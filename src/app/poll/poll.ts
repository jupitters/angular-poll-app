import { Component } from '@angular/core';
import { PollService } from '../poll';

@Component({
  selector: 'app-poll',
  imports: [],
  templateUrl: './poll.html',
  styleUrl: './poll.css',
})
export class Poll {
  constructor(private pollService: PollService) { }

  loadPolls(){
  }
}
