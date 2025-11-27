import { Component, inject, Input } from '@angular/core';
import { CharactersService } from '../../services/characters.service';
import { Character } from '../../interfaces/character.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-character-view',
  imports: [RouterLink],
  templateUrl: './character-view.component.html',
  styleUrl: './character-view.component.css'
})
export class CharacterViewComponent {
  @Input() idCharacter: string = "";
  charactersService = inject(CharactersService);
  character: Character | undefined;

  async ngOnInit() {
    //console.log(this.idCharacter)
    let id = parseInt(this.idCharacter)
    this.character = await this.charactersService.getById(id)

  }
}
