export interface OptionVote {
  voteOption: string;
  voteCount: number;
}

export interface Poll {
  question: string;
  options: OptionVote[];
}
