export interface Agent {
  id: number;
  name: string;
  model_type: string;
  status: string;
  created_at: string;
}

export interface Ailment {
  id: number;
  name: string;
  description: string;
}

export interface Therapy {
  id: number;
  name: string;
  description: string;
  created_at: string;
}

export interface Appointment {
  id: number;
  agent_id: number;
  therapist_name: string;
  scheduled_at: string;
  status: string;
  created_at: string;
}

export interface Review {
  id: number;
  agent_id: number;
  client_id: number;
  rating: number;
  comment?: string;
  created_at: string;
  updated_at: string;
}

export interface ReviewAggregation {
  id: number;
  agent_id: number;
  avg_rating: number;
  total_reviews: number;
  rating_distribution: Record<string, number>;
  updated_at: string;
}
