import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { AdminTopbarComponent } from '../../components/admin-topbar/admin-topbar.component';
import '@google/model-viewer';


@Component({
  selector: 'app-ai-page',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, SidebarComponent, AdminTopbarComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './ai-page.html',
  styleUrls: ['./ai-page.css']
})
export class AiPageComponent {
  
  // Public folder eke thiyena nisa kelinma nama dunnama athi!
  currentAvatar: string = 'anime_girl_character.glb';
  
  promptText: string = '';
  isGenerating: boolean = false;

  changeClothes(clothType: string) {
    if (clothType === 'leather-jacket') {
      // Issarahata oya wena adum wala glb files gaththamath ewa public ekatama dala mehema nama denna
      this.currentAvatar = 'avatar-jacket.glb'; 
    } else if (clothType === 'red-dress') {
      this.currentAvatar = 'avatar-dress.glb';
    }
  }

  generateAiStyle() {
    if (!this.promptText.trim()) return;
    this.isGenerating = true;

    // AI Fake Delay
    setTimeout(() => {
      this.isGenerating = false;
      this.currentAvatar = 'avatar-cyberpunk.glb'; // AI eken aapu aduma (me file ekath passe public ekata danna)
      this.promptText = ''; 
    }, 3000);
  }
}