import { useState } from 'react';

const PhotoUpload = () => {
   const [photoUrl, setPhotoUrl] = useState('');

   // Call the takePhoto function when the user grants camera permission
   const takePhoto = async () => {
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
   };

   return (
     <button onClick={takePhoto}>Take Photo</button>
   );
};

export default PhotoUpload;