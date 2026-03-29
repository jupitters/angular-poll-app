import { Component, NgZone, OnInit } from '@angular/core';
import { PollService } from '../poll';
import { Poll } from '../poll.models';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgForOf } from '@angular/common';

@Component({
  selector: 'app-poll',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './poll.html',
  styleUrl: './poll.css',
})
export class PollComponent implements OnInit {
  newPoll: Poll = {
    question: '',
    options: [
      {voteOption: '', voteCount: 0},
      {voteOption: '', voteCount: 0}
    ]
  };
  polls: Poll[] = [];

  constructor(private pollService: PollService, private ngZone: NgZone) { }

  ngOnInit(): void {
    this.loadPolls();
  }

  loadPolls(){
    this.pollService.getPolls().subscribe({
      next: (data) => {
        this.ngZone.run(() => {
          this.polls = data;
        })
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  addOption(){
    this.newPoll.options.push({voteOption: '', voteCount: 0})
  }

  createPoll(){
    this.pollService.createPoll(this.newPoll).subscribe({
      next: (createdPoll) => {
        this.polls.push(createdPoll);
        this.resetPoll();
      },
      error: (error) => {
        console.log(error)
      }
    });
  }

  resetPoll(){
    this.newPoll = {
      question: '',
      options: [
        {voteOption: '', voteCount: 0},
        {voteOption: '', voteCount: 0}
      ]
    }
  }

  vote(pollId: number, optionIndex: number){
    this.pollService.vote(pollId, optionIndex).subscribe({
      next: () => {
        const poll = this.polls.find(p => p.id === pollId);
        if (poll){
          poll.options[optionIndex].voteCount++;
        }
      },
      error: (error) => {
        console.log(error)
      }
    })
  }

  trackByIndex(index: number): number{
    return index;
  }
}
