import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from './components/button/button.component';
import { CardComponent } from './components/card/card.component';
import { AnimationToggleComponent } from './components/animation-toggle/animation-toggle.component';
import { ImageResourceComponent } from './components/image-resource/image-resource.component';
import { LoaderComponent } from './components/loader/loader.component';
import { DeferLoadDirective } from './directives/defer-load.directive';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { RouterModule } from '@angular/router';
import { LogoComponent } from './components/logo/logo.component';
import { SeparatorComponent } from './components/separator/separator.component';
import { IconComponent } from './components/icon/icon.component';
import { DropdownComponent } from './components/dropdown/dropdown.component';
import { ClickOutsideDirective } from './directives/click-outside.directive';
import { TrackClickDirective } from './directives/track-click.directive';
import { AvatarComponent } from './components/avatar/avatar.component';
import { PanelComponent } from './components/panel/panel.component';
import { ThemeSwitchComponent } from './components/theme-switch/theme-switch.component';
import { SafePipe } from './pipes/safe.pipe';

@NgModule({
  imports: [
    CommonModule,
    FontAwesomeModule,
    RouterModule
  ],
  declarations: [
    DeferLoadDirective,
    ClickOutsideDirective,
    TrackClickDirective,
    ButtonComponent,
    AnimationToggleComponent,
    ImageResourceComponent,
    CardComponent,
    LoaderComponent,
    LogoComponent,
    SeparatorComponent,
    IconComponent,
    DropdownComponent,
    AvatarComponent,
    PanelComponent,
    ThemeSwitchComponent,
    SafePipe
  ],
  exports: [
    DeferLoadDirective,
    ClickOutsideDirective,
    TrackClickDirective,
    ButtonComponent,
    AnimationToggleComponent,
    ImageResourceComponent,
    CardComponent,
    LoaderComponent,
    LogoComponent,
    SeparatorComponent,
    IconComponent,
    DropdownComponent,
    AvatarComponent,
    PanelComponent,
    ThemeSwitchComponent,
    SafePipe
  ]
})
export class SharedModule { }
