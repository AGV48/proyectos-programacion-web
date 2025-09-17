
import { createClient } from '@supabase/supabase-js'
import { Injectable } from '@angular/core';
import { SUPABASE_KEY, SUPABASE_URL } from '../../../environments/environment';
import { v4 as uuidv4 } from 'uuid';

@Injectable({
  providedIn: 'root'
})
export class Storage {
  
  // supabaseUrl = 'https://ymnlcjxtwothirvjjrxb.supabase.co'
  supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

  async uploadFile(imageFile: File, username: string){
    
    const FileName = uuidv4();
    return this.supabase.storage
      .from('instapic')
      .upload(`${username}/${FileName}`, imageFile)
      .then((response) => {
        console.log('File uploaded successfully:', response);
        return response;
      })
      .catch((error) => {
        console.error('Error uploading file:', error);
      });
  }

  getImageUrl(fullPath: string){
    return `${SUPABASE_URL}/storage/v1/object/public/${fullPath}`
  }
}