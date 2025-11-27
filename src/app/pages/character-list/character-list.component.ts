import { Component, inject } from '@angular/core';
import { Character } from '../../interfaces/character.interface';
import { CharactersService } from '../../services/characters.service';
import { IResponse } from '../../interfaces/response.interface';
import { CharacterCardComponent } from "../../components/character-card/character-card.component";

@Component({
  selector: 'app-character-list',
  imports: [CharacterCardComponent],
  templateUrl: './character-list.component.html',
  styleUrl: './character-list.component.css'
})
export class CharacterListComponent {
  //necesitamos un array para almacenar los personajes
  arrCharacters: Character[] = [];
  //necesitamos el servicio para traernos los personaje. Injectable => inject()
  charactersService = inject(CharactersService)
  pageNext: string = "";
  pagePrev: string = "";

  ngOnInit() {
    //la funcion que nos asegura que el componente esta cargado
    this.getData()
    //console.log(this.arrCharacters)
  }

  gotoPrevPage() {
    this.getData(this.pagePrev)

  }

  gotoNextPage() {
    this.getData(this.pageNext)
  }

  async getData(url: string | undefined = undefined) {
    let response: IResponse = await this.charactersService.getAll(url)
    this.arrCharacters = response.items;
    this.pageNext = response.links.next;
    this.pagePrev = response.links.previous;
  }

}
