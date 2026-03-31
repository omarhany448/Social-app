import { Component, inject, OnInit } from '@angular/core';
import { NotificationService } from './notification.service';
import { Notification } from '../../core/models/notification.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.css',
})
export class NotificationComponent implements OnInit {
  private readonly notificationService = inject(NotificationService);

  notificationsList: Notification[] = [];
  selectedTab: 'all' | 'unread' = 'all';

  ngOnInit(): void {
    this.getNotifications();

    console.log(this.notificationsList);
  }
  

  getNotifications(): void {
    this.notificationService.getNotification().subscribe({
      next: (res) => {
        this.notificationsList = res.data.notifications;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

getUnreadCount(): number {
  return this.notificationsList.filter(n => !n.isRead).length;
}

  // action text
  getActionText(type: string): string {
    switch (type) {
      case 'follow_user':
        return 'started following you';
      case 'like_post':
        return 'liked your post';
      case 'share_post':
        return 'shared your post';
      default:
        return 'did something';
    }
  }

  // filter
  get filteredNotifications() {
    if (this.selectedTab === 'unread') {
      return this.notificationsList.filter((n) => !n.isRead);
    }
    return this.notificationsList;
  }

  // mark one
  markAsRead(id: string): void {
    this.notificationService.markAsRead(id).subscribe({
      next: () => {
        this.notificationsList = this.notificationsList.map((n) => {
          if (n._id === id) n.isRead = true;
          return n;
        });
      },
    });
  }

  // mark all
  markAllAsRead(): void {
    this.notificationService.markAllAsRead().subscribe({
      next: () => {
        this.notificationsList.forEach((n) => (n.isRead = true));
      },
    });
  }
}