export type Job = {
  _id: string;
  title: string;
  shortDescription: string;
  description: string;
  requirements: string[];
  rating: number;
  appliedCount: number;
  expiresOn?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type ApplicationPayload = {
  jobId: string;
  name: string;
  email: string;
  experience: number;
  upworkProfile?: string;
  freelanceProfile?: string;
  proofLink?: string;
};

export type Application = ApplicationPayload & {
  _id: string;
  status: "Pending" | "Reviewed" | "Approved" | "Rejected";
  createdAt?: string;
  updatedAt?: string;
};

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  message?: string;
};

export type User = {
  _id: string;
  name: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
};

export type AuthSession = {
  token: string;
  user: User;
};
