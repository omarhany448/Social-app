import { Pipe, PipeTransform } from '@angular/core';
import { Follower } from '../../../core/models/follower.interface';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(allList: Follower[], searchWord: string): Follower[] {
    return allList.filter((item) => item.name.toLowerCase().includes(searchWord.toLowerCase()));
  }

}
