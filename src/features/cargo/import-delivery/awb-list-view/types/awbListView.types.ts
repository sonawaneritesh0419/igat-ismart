// AWB list view: filters aani result chi ol (doc section 6)

export type AwbListViewFilters = {
  dateFrom: string;
  dateTo: string;
  searchOption: string;
  awbNumber: string;
};

// Result madhli ek ol
export type AwbListViewRow = { id: string; awb: string; airline: string; agent: string; date: string; weight: string };
