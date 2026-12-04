import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titleCase',
})
export class TitleCasePipe implements PipeTransform {
  transform(value: string): unknown {
    const lowerValue = value.toLowerCase();
    const aValue = lowerValue.split(' ');
    const titleCaseValue = aValue
      .map((n) => {
        return n.charAt(0).toUpperCase() + n.slice(1);
      })
      .join(' ');
    console.log('Convert Value', titleCaseValue);
    return titleCaseValue;
  }
}
