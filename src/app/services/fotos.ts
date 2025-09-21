import { Foto } from './../models/foto.interface';
import { Injectable, StreamingResourceOptions } from '@angular/core';
import { Camera, CameraResultType, CameraSource, Photo } from '@capacitor/camera';
import { Filesystem, Directory } from '@capacitor/filesystem'
import { Preferences } from '@capacitor/preferences';



@Injectable({
  providedIn: 'root'
})
export class Fotos {


  public fotos: Foto[] = [];
  private PHOTO_STORAGE: string = 'fotos';

  constructor() { }

  public async addImage() {

    const image = await Camera.getPhoto({
      quality: 100,
      resultType: CameraResultType.Uri,
      source: CameraSource.Camera
    })

    const foto = await this.saveImage(image);

    this.fotos.unshift(foto);

    await Preferences.set({ key: this.PHOTO_STORAGE, value: JSON.stringify(this.fotos) });
  }


  public async saveImage(file: Photo) {
    const base64 = await this.readAsBase64(file);

    const fileName = `${new Date().getTime()}.jpg`


    const saveFile = await Filesystem.writeFile({
      data: base64 as string,
      directory: Directory.Data,
      path: fileName
    });

    return {
      filepath: fileName,
      webviewPath: saveFile.uri
    }

  }


  public async readAsBase64(file: Photo) {

    const response = await fetch(file.webPath!);
    const blob = await response.blob();

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => resolve(reader.result as string);
      reader.readAsDataURL(blob);
    })
  }

  public async getFotos() {

    const listafotos = await Preferences.get({ key: this.PHOTO_STORAGE });
    this.fotos = JSON.parse(listafotos.value!) || []


    for (let foto of this.fotos) {
      const readFile = await Filesystem.readFile({
        path: foto.filepath,
        directory: Directory.Data
      })

      foto.webviewPath = `data:image/jpeg;base64,${readFile.data}`
    }
  }

}
