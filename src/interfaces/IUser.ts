import type {IGeneral} from "./IGeneral.ts";



export interface IUser {
  name: string;
  status: IGeneral;
  department: IGeneral;
  country: IGeneral;
}