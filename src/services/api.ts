import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
  errorCode?: string;
}

export interface Event {
  id: number;
  name: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  decorationTypes?: DecorationType[];
}

export interface DecorationType {
  id: number;
  name: string;
  description: string;
  isActive: boolean;
  displayOrder: number;
  eventId: number;
  eventName: string;
  createdAt: string;
  updatedAt: string;
  decorationImages?: DecorationImage[];
}

export interface DecorationImage {
  id: number;
  name: string;
  imageUrl: string;
  description: string;
  isActive: boolean;
  displayOrder: number;
  decorationTypeId: number;
  decorationTypeName: string;
  createdAt: string;
  updatedAt: string;
}

export interface PdfGenerationRequest {
  eventId: number;
  eventName: string;
  selectedImages: DecorationImage[];
}

export const getEvents = async (): Promise<Event[]> => {
  const response = await api.get<ApiResponse<Event[]>>('/events');
  return response.data.data;
};

export const getDecorationTypesByEventId = async (eventId: number): Promise<DecorationType[]> => {
  const response = await api.get<ApiResponse<DecorationType[]>>(`/decoration-types/event/${eventId}`);
  return response.data.data;
};

export const getAllDecorationTypes = async (): Promise<DecorationType[]> => {
  const response = await api.get<ApiResponse<DecorationType[]>>('/decoration-types');
  return response.data.data;
};

export const getDecorationImagesByDecorationTypeId = async (decorationTypeId: number): Promise<DecorationImage[]> => {
  const response = await api.get<ApiResponse<DecorationImage[]>>(`/decoration-images/decoration-type/${decorationTypeId}`);
  return response.data.data;
};

export const getAllDecorationImages = async (): Promise<DecorationImage[]> => {
  const response = await api.get<ApiResponse<DecorationImage[]>>('/decoration-images');
  return response.data.data;
};

export const generatePdf = async (request: PdfGenerationRequest): Promise<Blob> => {
  const response = await api.post('/pdf/generate', request, {
    responseType: 'blob', // Important for downloading files
  });
  return response.data;
};

export default api;
