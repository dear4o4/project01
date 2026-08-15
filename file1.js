const { v4: uuidv4 } = require('uuid');
const { Camera } = require('nativescript-camera');
const { SupabaseClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabase = new SupabaseClient(
  'https://[YOUR_SUPABASE_URL].supabase.co',
  '[YOUR_SUPABASE_KEY]',
  '[YOUR_SUPABASE_SECRET]'
);

// Define a function to take a photo and upload it to Supabase
async function takePhoto() {
   const photoPath = await Camera.getPhoto({
     allowEditing: true,
     quality: 100,
     saveToPhotoAlbum: true,
     base64: true,
     targetWidth: 1000,
     targetHeight: 1000,
     subjectToDevicePermissions: true,
     encodingType: Camera.EncodingType.JPEG,
     mediaType: Camera.MediaType.PHOTO,
   });

   // Generate a unique ID for the photo
   const photoId = uuidv4();

   // Create a new photo document in Supabase
   const photoResponse = await supabase.from('photos').insert({
     id: photoId,
     photo_path: photoPath,
   });

   // Get the photo URL from Supabase
   const photoUrl = photoResponse.url;

   // Send the photo URL to your server every second
   setInterval(async () => {
     // Make a GET request to your server with the photo URL
     const response = await fetch(`http://[YOUR_SERVER_URL]/send-photo?photo_url=${photoUrl}`);

     // Log any errors that occur during the request
     if (!response.ok) {
       console.error(`Error sending photo: ${response.statusText}`);
     }
   }, 1000);
}

// Call the takePhoto function when the user grants camera permission
Camera.requestPermissions()
   .then(() => takePhoto())
   .catch(console.error);