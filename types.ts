import React, { ReactNode } from "react";

export interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: ReactNode;
}