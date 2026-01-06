import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type Role = 'guest' | 'user' | 'admin';

@Injectable({ providedIn: 'root' })
export class RoleService {
  private storageKey = 'role_v1';
  private roleSubject = new BehaviorSubject<Role>(this.load());
  role$ = this.roleSubject.asObservable();

  private load(): Role {
    try {
      const r = localStorage.getItem(this.storageKey) as Role | null;
      return r || 'guest';
    } catch {
      return 'guest';
    }
  }

  setRole(r: Role) {
    this.roleSubject.next(r);
    try { localStorage.setItem(this.storageKey, r); } catch {}
  }

  getRole(): Role {
    return this.roleSubject.value;
  }
}
