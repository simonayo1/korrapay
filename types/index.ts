export interface Transaction {
  id: string;
  type: "sent" | "received";
  amount: number;
  currency: string;
  from?: string;
  to?: string;
  time: string;
  status: "completed" | "pending" | "failed";
}

export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  color: string;
}

import { StackNavigationProp } from "@react-navigation/stack";

type navigations = {
  welcome: undefined;
  createwallet: undefined;
  login: undefined;
  dashboard: undefined;
};

export type NavigationProp = StackNavigationProp<navigations>;
