import { Lead, TestResult } from '../types';

// In a real app, this would be an API call to a backend (Supabase, Firebase, Node, etc.)
export const saveLeadData = (lead: Lead) => {
  const existingLeads = JSON.parse(localStorage.getItem('panther_leads') || '[]');
  localStorage.setItem('panther_leads', JSON.stringify([...existingLeads, { ...lead, timestamp: new Date().toISOString() }]));
  console.log("Lead Saved to Internal DB:", lead);
};

export const saveTestResult = (lead: Lead, result: TestResult) => {
  const existingResults = JSON.parse(localStorage.getItem('panther_results') || '[]');
  localStorage.setItem('panther_results', JSON.stringify([...existingResults, { 
    leadEmail: lead.whatsapp, // using whatsapp as key for demo
    result, 
    timestamp: new Date().toISOString() 
  }]));
  console.log("Result Saved to Internal DB:", result);
};