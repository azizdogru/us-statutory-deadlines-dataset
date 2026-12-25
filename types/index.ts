export interface SecurityDepositAndSubleaseLaw {
  code: string;
  state: string;
  deposit_return_days: number;
  deposit_limit: string;
  deposit_statute: string;
  sublease_statute: string;
  landlord_consent_rule: string;
}

export interface DmvSellerReleaseDeadline {
  code: string;
  state: string;
  agency_name: string;
  official_form: string;
  reporting_deadline_days: number;
  governing_statute: string;
  online_filing_available: boolean;
}

export interface NotaryAndPerjuryStatute {
  code: string;
  state: string;
  notary_act: string;
  notary_statute: string;
  perjury_statute: string;
  allows_unsworn_declaration: boolean;
}

export interface RealEstateDeedRecordingRule {
  code: string;
  state: string;
  conveyance_statute: string;
  recording_statute: string;
  recorder_office: string;
  requires_witnesses: boolean;
  witness_count: number;
  common_transfer_tax_exemptions: string[];
}
