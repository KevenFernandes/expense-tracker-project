import {
  ClapperboardIcon,
  FuelIcon,
  GraduationCapIcon,
  HandPlatterIcon,
  HouseHeartIcon,
  HouseIcon,
  LandmarkIcon,
  PawPrintIcon,
  ReceiptIcon,
  ShoppingCartIcon,
  StoreIcon,
  TvMinimalPlayIcon,
} from "lucide-react";
import { ColorCategoryTypes, IconsCategoryTypes } from "../types/category-type";

export const colorsStyleMap = {
  red: "bg-red-400",
  blue: "bg-blue-400",
  green: "bg-green-400",
  orange: "bg-orange-400",
  yellow: "bg-yellow-400",
};

export const iconsMap = {
  food: HandPlatterIcon,
  housing: HouseIcon,
  utilities: ReceiptIcon,
  supermarket: ShoppingCartIcon,
  transport: FuelIcon,
  health: HouseHeartIcon,
  education: GraduationCapIcon,
  subscription: TvMinimalPlayIcon,
  entertainment: ClapperboardIcon,
  shopping: StoreIcon,
  pets: PawPrintIcon,
  debts: LandmarkIcon,
};

export const iconsKeys = Object.keys(iconsMap) as IconsCategoryTypes[];
export const colorsKeys = Object.keys(colorsStyleMap) as ColorCategoryTypes[];
