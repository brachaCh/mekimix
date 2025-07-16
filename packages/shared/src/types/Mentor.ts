interface FamilyMentor {
  id: string;
  familyName: string;
}

export interface Mentor {
  id: string;
  name: string;
  familyCount: number;
  active: boolean; 
  families: FamilyMentor[]; 
}
