import { Component, inject } from '@angular/core';
import { Storage } from '../../../shared/services/storage';
import { Auth } from '../../../shared/services/auth';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { UserService } from '../../../shared/services/user-service';

@Component({
  selector: 'app-upload',
  imports: [],
  templateUrl: './upload.html',
  styleUrl: './upload.css'
})
export class Upload {

  storageService = inject(Storage)
  authService = inject(Auth)
  router = inject(Router)
  userService = inject(UserService)

  onUploadImage(event: Event){
    
    let inputFile = event.target as HTMLInputElement;
    if(!inputFile.files || inputFile.files.length <= 0) {
      return;
    }

  const imageFile = inputFile.files[0];

  const username = this.authService.getUserLogged().username;
  this.storageService.uploadFile(imageFile, username)
  .then((response) => {
    if (response && response.data){
      const url = this.storageService.getImageUrl(response.data.fullPath);
      this.userService.saveImageUrl(username, url);
      console.log('File uploaded successfully:', response.data.fullPath);
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Imagen subida correctamente",
        showConfirmButton: false,
        timer: 1500
      });
    } else if (response){
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: "Error al subir la imagen",
        showConfirmButton: false,
        timer: 1500
      });
      console.log('Error uploading file:', response.error);
    }
  })
  .catch((error) => {
    console.error('Error uploading file:', error);
  });
  console.log(event)

  this.router.navigate(['home']);
}

}

