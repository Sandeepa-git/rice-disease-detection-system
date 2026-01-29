import os
import tensorflow as tf
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.applications import EfficientNetB0
from tensorflow.keras.applications.efficientnet import preprocess_input
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout
from tensorflow.keras.models import Model
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.callbacks import ReduceLROnPlateau, EarlyStopping, ModelCheckpoint

# Configuration
DATASET_DIR = r'D:\Rice Disease'
MODEL_SAVE_PATH = 'models/rice_disease_model.h5'
IMG_SIZE = (224, 224)
BATCH_SIZE = 32
EPOCHS_HEAD = 20
EPOCHS_FINE_TUNE = 30
LEARNING_RATE_HEAD = 1e-4
LEARNING_RATE_FINE_TUNE = 1e-5
SAMPLES_PER_GROUP = 200 # 200 Train, 200 Val, 200 Test

def create_model(num_classes):
    """Creates an EfficientNetB0 based model for Transfer Learning."""
    base_model = EfficientNetB0(weights='imagenet', include_top=False, input_shape=IMG_SIZE + (3,))
    
    # Freeze the base model initially
    base_model.trainable = False
    
    x = base_model.output
    x = GlobalAveragePooling2D()(x)
    x = Dropout(0.2)(x) # EfficientNet typically uses smaller dropout
    predictions = Dense(num_classes, activation='softmax')(x)
    
    model = Model(inputs=base_model.input, outputs=predictions)
    return model

def prepare_dataframe(dataset_dir):
    """
    Scans the directory and creates a DataFrame with filepaths and labels.
    Performs the 200/200/200 split.
    """
    if not os.path.exists(dataset_dir):
        print(f"Error: Dataset not found at {dataset_dir}")
        return None, None, None

    classes = [d for d in os.listdir(dataset_dir) if os.path.isdir(os.path.join(dataset_dir, d))]
    
    train_data = []
    val_data = []
    test_data = []

    for class_name in classes:
        class_dir = os.path.join(dataset_dir, class_name)
        images = [os.path.join(class_dir, img) for img in os.listdir(class_dir) 
                  if img.lower().endswith(('.png', '.jpg', '.jpeg'))]
        
        # Shuffle images to ensure random selection
        np.random.shuffle(images)
        
        if len(images) < (SAMPLES_PER_GROUP * 3):
             print(f"Warning: Class '{class_name}' has only {len(images)} images. "
                   f"Required {SAMPLES_PER_GROUP*3}. Taking available as proportional split.")
             # Fallback logic: 1/3 split if not enough data
             n = len(images) // 3
             train_imgs = images[:n]
             val_imgs = images[n:2*n]
             test_imgs = images[2*n:]
        else:
             train_imgs = images[:SAMPLES_PER_GROUP]
             val_imgs = images[SAMPLES_PER_GROUP : SAMPLES_PER_GROUP*2]
             test_imgs = images[SAMPLES_PER_GROUP*2 : SAMPLES_PER_GROUP*3]

        for img in train_imgs:
            train_data.append({'filename': img, 'class': class_name})
        for img in val_imgs:
            val_data.append({'filename': img, 'class': class_name})
        for img in test_imgs:
            test_data.append({'filename': img, 'class': class_name})

    return pd.DataFrame(train_data), pd.DataFrame(val_data), pd.DataFrame(test_data)

def plot_history(history, history_fine=None):
    acc = history.history['accuracy']
    val_acc = history.history['val_accuracy']
    loss = history.history['loss']
    val_loss = history.history['val_loss']

    if history_fine:
        acc += history_fine.history['accuracy']
        val_acc += history_fine.history['val_accuracy']
        loss += history_fine.history['loss']
        val_loss += history_fine.history['val_loss']

    plt.figure(figsize=(12, 6))
    plt.subplot(1, 2, 1)
    plt.plot(acc, label='Training Accuracy')
    plt.plot(val_acc, label='Validation Accuracy')
    plt.legend(loc='lower right')
    plt.title('Training and Validation Accuracy')
    plt.grid(True)

    plt.subplot(1, 2, 2)
    plt.plot(loss, label='Training Loss')
    plt.plot(val_loss, label='Validation Loss')
    plt.legend(loc='upper right')
    plt.title('Training and Validation Loss')
    plt.grid(True)
    
    save_path = 'models/training_history.png'
    plt.savefig(save_path)
    print(f"Training history plot saved to {save_path}")

def train():
    # Ensure model directory exists
    os.makedirs(os.path.dirname(MODEL_SAVE_PATH), exist_ok=True)
    
    print("Preparing DataFrames...")
    train_df, val_df, test_df = prepare_dataframe(DATASET_DIR)
    
    if train_df is None or train_df.empty:
        print("No data found. Exiting.")
        return

    print(f"Training Set: {len(train_df)} images")
    print(f"Validation Set: {len(val_df)} images")
    print(f"Test Set: {len(test_df)} images")
    
    # Data Generators
    # Note: flow_from_dataframe requires absolute paths if directory is None, which we have provided
    train_datagen = ImageDataGenerator(
        preprocessing_function=preprocess_input,
        rotation_range=40,
        width_shift_range=0.2,
        height_shift_range=0.2,
        shear_range=0.2,
        zoom_range=0.2,
        horizontal_flip=True,
        vertical_flip=True,
        brightness_range=[0.8, 1.2],
        fill_mode='nearest'
    )

    test_datagen = ImageDataGenerator(preprocessing_function=preprocess_input)

    train_generator = train_datagen.flow_from_dataframe(
        dataframe=train_df,
        x_col='filename',
        y_col='class',
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical'
    )

    validation_generator = test_datagen.flow_from_dataframe(
        dataframe=val_df,
        x_col='filename',
        y_col='class',
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical'
    )
    
    test_generator = test_datagen.flow_from_dataframe(
        dataframe=test_df,
        x_col='filename',
        y_col='class',
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical',
        shuffle=False 
    )

    num_classes = len(train_generator.class_indices)
    print(f"Detected {num_classes} classes: {list(train_generator.class_indices.keys())}")

    model = create_model(num_classes)
    
    model.compile(optimizer=Adam(learning_rate=LEARNING_RATE_HEAD),
                  loss='categorical_crossentropy',
                  metrics=['accuracy'])

    callbacks = [
        ModelCheckpoint(MODEL_SAVE_PATH, save_best_only=True, monitor='val_accuracy', mode='max'),
        ReduceLROnPlateau(monitor='val_loss', factor=0.2, patience=3, min_lr=1e-6, verbose=1),
        EarlyStopping(monitor='val_loss', patience=5, restore_best_weights=True, verbose=1)
    ]

    print("Phase 1: Training Head...")
    history = model.fit(
        train_generator,
        steps_per_epoch=train_generator.samples // BATCH_SIZE,
        validation_data=validation_generator,
        validation_steps=validation_generator.samples // BATCH_SIZE,
        epochs=EPOCHS_HEAD,
        callbacks=callbacks
    )

    print("\nPhase 2: Fine-tuning Base Model...")
    
    # Unfreeze layers, but keep BatchNorm frozen
    for layer in model.layers:
        if isinstance(layer, tf.keras.layers.BatchNormalization):
            layer.trainable = False
        else:
            layer.trainable = True
            
    print(f"Unfrozen all layers (except BatchNorm) for deep fine tuning.")

    # Recompile with lower learning rate
    model.compile(optimizer=Adam(learning_rate=LEARNING_RATE_FINE_TUNE),
                  loss='categorical_crossentropy',
                  metrics=['accuracy'])

    history_fine = model.fit(
        train_generator,
        steps_per_epoch=train_generator.samples // BATCH_SIZE,
        validation_data=validation_generator,
        validation_steps=validation_generator.samples // BATCH_SIZE,
        epochs=EPOCHS_HEAD + EPOCHS_FINE_TUNE,
        initial_epoch=history.epoch[-1],
        callbacks=callbacks
    )
    
    # Save final model explicitly if mostly converged, though Checkpoint handles best
    model.save('models/rice_disease_model_final.h5')
    print(f"Final model saved to models/rice_disease_model_final.h5")
    
    # Plot history
    plot_history(history, history_fine)

    # Evaluate on Test Set
    print("\nEvaluating on Test Set...")
    loss, accuracy = model.evaluate(test_generator)
    print(f"Test Accuracy: {accuracy*100:.2f}%")

    with open('models/class_indices.txt', 'w') as f:
        f.write(str(train_generator.class_indices))

if __name__ == "__main__":
    train()
