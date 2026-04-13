export interface User {
  _id: string;
  name: string;
  usn: string;
  email: string;
  role: 'student' | 'admin';
}

export interface Title {
  _id: string;
  titleName: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
  upvotesCount: number;
  downvotesCount: number;
  isActive: boolean;
  createdBy?: string;
}

export interface Nomination {
  _id: string;
  titleId: Title;
  nominatedBy: string;
  nomineeId: User;
}

export interface FinalNominee {
  _id: string;
  titleId: Title;
  nominees: User[];
}

export interface Result {
  _id: string;
  titleId: Title;
  winnerId: User;
  voteCount: number;
}

export interface AdminStats {
  totalVoters: number;
  stats: Array<{
    titleId: Title;
    nomineeId: User;
    voteCount: number;
  }>;
}

export interface FinalNomineeUser {
  _id: string;
  name: string;
  usn: string;
}

export interface FinalNomineeEntry {
  user: FinalNomineeUser;
  count: number;
}

export interface FinalNomineesResponse {
  title: {
    _id: string;
    titleName: string;
  };
  nominees: FinalNomineeEntry[];
}

export interface ResultResponse {
  title: {
    _id: string;
    titleName: string;
  };
  winner: {
    _id: string;
    name: string;
    usn: string;
  };
  votes: number;
}