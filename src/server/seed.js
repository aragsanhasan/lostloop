import { meta } from '../shared/schema.js';
import { isoInDays } from '../shared/dates.js';

const rows = [["Black phone","lost","electronics","black","Library",-2],["Phone with cracked case","found","electronics","black","Library",-1],["Blue jacket","lost","clothing","blue","Gym",-5],["Student card","found","documents","white","Cafeteria",0],["Key ring","lost","keys","silver","Parking",-3],["Silver keys","found","keys","silver","Parking",-3]];

export function seedItems() {
  return rows.map((row, index) => {
    const item = { id: String(index + 1) };
    meta.fields.forEach((field, i) => {
      item[field.key] = field.type === 'date' ? isoInDays(row[i]) : row[i];
    });
    return item;
  });
}
