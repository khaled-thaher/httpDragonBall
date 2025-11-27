import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Character } from '../interfaces/character.interface';
import { IResponse } from '../interfaces/response.interface';

@Injectable({
  providedIn: 'root'
})
export class CharactersService {
  //siempre que quiera hacer peticiones a apis necesito inyectar en el servicio el httpClient.
  httpClient = inject(HttpClient);
  url: string = "https://dragonball-api.com/api/characters"

  //el servicio tengo que crear los metodos/funciones que me permitan extraer informacion.

  /*
  * Obtener todos los personajes de la api.
  */
  getAll(url: string = this.url) {
    //https://dragonball-api.com/api/characters?page=3&limit=10
    // lastValueFrom convierte un observable en promesa
    return lastValueFrom(
      this.httpClient.get<IResponse>(url)
    )
  }

  /*
  * Obtener un unico personaje
  */
  getById(idCharacter: number) {
    //https://dragonball-api.com/api/characters/1
    return lastValueFrom(
      this.httpClient.get<Character>(`${this.url}/${idCharacter}`)
    )
  }

}
