import { Component, OnInit } from '@angular/core';
import { Item, ItemsService } from '../../services/items';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-items',
  imports: [FormsModule, CommonModule],
  templateUrl: './items.html',
  standalone: true,
})
export class ItemsComponent implements OnInit {
  // items$!: Observable<Item[]>;
  // newItem!: string;
  items: Item[] = [];
  newItem: string = '';
  constructor(private itemService: ItemsService) {}
  ngOnInit(): void {
    this.load();
  }
  load() {
    // this.items$ = this.itemService.getAll();
    this.itemService.getAll().subscribe((res) => {
      this.items = res;
    });
  }
  // add() {
  //   if (!this.newItem.trim()) return;
  //   this.itemService.add({ name: this.newItem }).subscribe(() => {
  //     this.newItem = '';
  //     this.load();
  //   });
  // }
  // delete(id: number) {
  //   this.itemService.delete(id).subscribe(() => this.load());
  // }
  add() {
    if (!this.newItem.trim()) return;

    // 1️⃣ أضف مباشرة للواجهة
    const temp: Item = { name: this.newItem };
    this.items.push(temp);

    // 2️⃣ أرسل الطلب للسيرفر
    this.itemService.add({ name: this.newItem }).subscribe({
      next: (savedItem) => {
        // عوّض العنصر المؤقت بالعنصر الحقيقي (مع id)
        const index = this.items.indexOf(temp);
        this.items[index] = savedItem;
      },
      error: () => {
        // في حالة الخطأ احذف العنصر الذي أضفناه مؤقتاً
        this.items = this.items.filter((i) => i !== temp);
      },
    });

    this.newItem = '';
  }

  delete(id: number) {
    // 1️⃣ احذف فوراً من الواجهة بدون انتظار API
    const deletedItem = this.items.find((i) => i.id === id)!;
    this.items = this.items.filter((i) => i.id !== id);

    // 2️⃣ أرسل الطلب للـ API
    this.itemService.delete(id).subscribe({
      error: () => {
        // عند فشل الحذف: رجعه
        this.items.push(deletedItem);
      },
    });
  }
}
