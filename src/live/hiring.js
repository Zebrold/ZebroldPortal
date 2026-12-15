// The hiring journey's stages, shared by the HR and Careers pages.
export const stages = [
  ['applied', 'Applied'],
  ['test_released', 'Test released'],
  ['test_submitted', 'Test submitted'],
  ['reviewed', 'Reviewed'],
  ['offer_sent', 'Offer sent'],
  ['offer_accepted', 'Offer accepted'],
  ['documents_submitted', 'Documents submitted'],
  ['documents_verified', 'Documents verified'],
  ['hired', 'Hired'],
  ['rejected', 'Not selected'],
  ['withdrawn', 'Withdrawn'],
];
export const stageName = Object.fromEntries(stages);
export const stageTone = (s) =>
  ({ hired: 'green', documents_verified: 'green', offer_accepted: 'green', rejected: 'red', withdrawn: 'grey' })[s] || 'amber';

// The steps a candidate sees on their status page.
export const journey = [
  ['applied', 'Applied'],
  ['test', 'Test'],
  ['reviewed', 'Review'],
  ['offer', 'Offer'],
  ['documents', 'Documents'],
  ['hired', 'Employee ID'],
];
const order = stages.map(([k]) => k);
export function journeyStep(stage) {
  const i = order.indexOf(stage);
  if (i <= 0) return 0;
  if (i <= 2) return 1;
  if (i === 3) return 2;
  if (i <= 5) return 3;
  if (i <= 7) return 4;
  return stage === 'hired' ? 5 : -1;
}

export const documentKinds = [
  ['id_proof', 'Photo ID (Aadhaar, PAN or passport)', true],
  ['address_proof', 'Address proof', true],
  ['education', 'Education certificates', true],
  ['photo', 'Passport-size photo', true],
  ['bank', 'Bank details (cancelled cheque or passbook page)', true],
  ['experience', 'Relieving or experience letter (if you worked before)', false],
];
export const documentName = Object.fromEntries(documentKinds.map(([k, n]) => [k, n]));

export const jobKinds = ['Full-time', 'Internship', 'Apprenticeship', 'Graduate trainee', 'Contract'];
