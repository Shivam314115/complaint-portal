import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../environments/environment';

interface Complaint {
  id: number;
  title: string;
  description: string;
  category: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: string;
  createdByEmail: string;
  assignedToEmail?: string | null;
  assignedToName?: string | null;
  createdAt: string;
  updatedAt?: string | null;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly API_URL = environment.apiUrl;

  // Screen State
  screen = signal<'auth' | 'user' | 'admin'>('auth');
  authMode = signal<'login' | 'register'>('login');

  // Form Inputs
  name = signal('');
  email = signal('');
  password = signal('');

  loginEmail = signal('');
  loginPassword = signal('');
  showLoginPassword = signal(false);
  showRegisterPassword = signal(false);

  // Complaint Form Inputs
  compTitle = signal('');
  compDescription = signal('');
  compCategory = signal('');
  compPriority = signal('MEDIUM');

  // Edit Complaint Inputs
  editingComplaintId = signal<number | null>(null);
  editTitle = signal('');
  editDescription = signal('');
  editCategory = signal('');
  editPriority = signal<'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'>('MEDIUM');

  // Logged-in User Info
  token = signal<string | null>(null);
  userName = signal<string | null>(null);
  userEmail = signal<string | null>(null);
  userRole = signal<string | null>(null);

  // Lists & Data
  complaints = signal<Complaint[]>([]);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  constructor(private http: HttpClient) {}

  ngOnInit() {
    // Restore session if exists
    const storedToken = localStorage.getItem('token');
    const storedName = localStorage.getItem('name');
    const storedEmail = localStorage.getItem('email');
    const storedRole = localStorage.getItem('role');

    if (storedToken && storedRole) {
      this.token.set(storedToken);
      this.userName.set(storedName);
      this.userEmail.set(storedEmail);
      this.userRole.set(storedRole);
      
      if (storedRole === 'ROLE_ADMIN') {
        this.screen.set('admin');
      } else {
        this.screen.set('user');
      }
      this.loadComplaints();
    }
  }

  setAuthMode(mode: 'login' | 'register') {
    this.authMode.set(mode);
    this.clearMessages();
  }

  clearMessages() {
    this.errorMessage.set(null);
    this.successMessage.set(null);
  }

  showSuccess(msg: string) {
    this.successMessage.set(msg);
    this.errorMessage.set(null);
    setTimeout(() => this.successMessage.set(null), 5000);
  }

  showError(msg: string) {
    this.errorMessage.set(msg);
    this.successMessage.set(null);
    setTimeout(() => this.errorMessage.set(null), 7000);
  }

  toggleLoginPasswordVisibility() {
    this.showLoginPassword.update((visible) => !visible);
  }

  toggleRegisterPasswordVisibility() {
    this.showRegisterPassword.update((visible) => !visible);
  }

  canUserChangeComplaint(item: Complaint) {
    return item.status === 'OPEN';
  }

  login() {
    this.clearMessages();
    const payload = {
      email: this.loginEmail(),
      password: this.loginPassword()
    };

    this.http.post<any>(`${this.API_URL}/auth/login`, payload).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('id', res.id);
        localStorage.setItem('name', res.name);
        localStorage.setItem('email', res.email);
        localStorage.setItem('role', res.role);

        this.token.set(res.token);
        this.userName.set(res.name);
        this.userEmail.set(res.email);
        this.userRole.set(res.role);

        if (res.role === 'ROLE_ADMIN') {
          this.screen.set('admin');
        } else {
          this.screen.set('user');
        }

        this.showSuccess(`Welcome back, ${res.name}!`);
        this.loadComplaints();
      },
      error: (err) => {
        const msg = err.error?.message || 'Authentication failed. Please verify credentials.';
        this.showError(msg);
      }
    });
  }

  register() {
    this.clearMessages();
    const payload = {
      name: this.name(),
      email: this.email(),
      password: this.password()
    };

    this.http.post<any>(`${this.API_URL}/auth/register`, payload).subscribe({
      next: (res) => {
        this.showSuccess('Registration successful! Please login.');
        this.authMode.set('login');
        this.loginEmail.set(payload.email);
        this.loginPassword.set(payload.password);
        // Clear fields
        this.name.set('');
        this.email.set('');
        this.password.set('');
      },
      error: (err) => {
        const msg = err.error?.message || 'Registration failed. Please check inputs.';
        this.showError(msg);
      }
    });
  }

  logout() {
    localStorage.clear();
    this.token.set(null);
    this.userName.set(null);
    this.userEmail.set(null);
    this.userRole.set(null);
    this.complaints.set([]);
    this.cancelEditComplaint();
    this.screen.set('auth');
    this.clearMessages();
  }

  getHeaders() {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.token()}`
    });
  }

  loadComplaints() {
    const headers = this.getHeaders();
    if (this.userRole() === 'ROLE_ADMIN') {
      this.http.get<{ content: Complaint[] }>(`${this.API_URL}/admin/complaints?size=100`, { headers }).subscribe({
        next: (res) => {
          this.complaints.set(res.content || []);
        },
        error: (err) => {
          this.showError('Could not load administrative complaints.');
        }
      });
    } else {
      this.http.get<Complaint[]>(`${this.API_URL}/complaints`, { headers }).subscribe({
        next: (res) => {
          this.complaints.set(res);
        },
        error: (err) => {
          this.showError('Could not load complaints.');
        }
      });
    }
  }

  createComplaint() {
    this.clearMessages();
    const headers = this.getHeaders();
    const payload = {
      title: this.compTitle(),
      description: this.compDescription(),
      category: this.compCategory(),
      priority: this.compPriority()
    };

    this.http.post<any>(`${this.API_URL}/complaints`, payload, { headers }).subscribe({
      next: (res) => {
        this.showSuccess('Complaint submitted successfully!');
        this.compTitle.set('');
        this.compDescription.set('');
        this.compCategory.set('');
        this.compPriority.set('MEDIUM');
        this.cancelEditComplaint();
        this.loadComplaints();
      },
      error: (err) => {
        const msg = err.error?.message || 'Submission failed. Minimum length rules: Title (5 chars), Description (10 chars).';
        this.showError(msg);
      }
    });
  }

  startEditComplaint(item: Complaint) {
    this.clearMessages();
    if (!this.canUserChangeComplaint(item)) {
      this.showError('This complaint is locked because an admin has started processing it.');
      return;
    }
    this.editingComplaintId.set(item.id);
    this.editTitle.set(item.title);
    this.editDescription.set(item.description);
    this.editCategory.set(item.category);
    this.editPriority.set(item.priority);
  }

  cancelEditComplaint() {
    this.editingComplaintId.set(null);
    this.editTitle.set('');
    this.editDescription.set('');
    this.editCategory.set('');
    this.editPriority.set('MEDIUM');
  }

  saveComplaint(id: number) {
    this.clearMessages();
    const headers = this.getHeaders();
    const payload = {
      title: this.editTitle(),
      description: this.editDescription(),
      category: this.editCategory(),
      priority: this.editPriority()
    };

    this.http.put<Complaint>(`${this.API_URL}/complaints/${id}`, payload, { headers }).subscribe({
      next: (updated) => {
        this.complaints.update((items) =>
          items.map((item) => item.id === id ? updated : item)
        );
        this.cancelEditComplaint();
        this.showSuccess(`Complaint #${id} updated.`);
      },
      error: (err) => {
        const msg = err.error?.message || 'Update failed. Please check the complaint fields.';
        this.showError(msg);
      }
    });
  }

  deleteComplaint(id: number) {
    this.clearMessages();
    const item = this.complaints().find((complaint) => complaint.id === id);
    if (item && !this.canUserChangeComplaint(item)) {
      this.showError('This complaint is locked because an admin has started processing it.');
      return;
    }

    const confirmed = window.confirm(`Delete complaint #${id}? This cannot be undone.`);
    if (!confirmed) {
      return;
    }

    const headers = this.getHeaders();
    this.http.delete<void>(`${this.API_URL}/complaints/${id}`, { headers }).subscribe({
      next: () => {
        this.complaints.update((items) => items.filter((item) => item.id !== id));
        if (this.editingComplaintId() === id) {
          this.cancelEditComplaint();
        }
        this.showSuccess(`Complaint #${id} deleted.`);
      },
      error: (err) => {
        this.showError(err.error?.message || 'Delete failed.');
      }
    });
  }

  updateStatus(id: number, statusStr: string) {
    this.clearMessages();
    const headers = this.getHeaders();
    const payload = { status: statusStr };

    this.http.put<any>(`${this.API_URL}/admin/complaints/${id}/status`, payload, { headers }).subscribe({
      next: (res) => {
        this.showSuccess(`Complaint #${id} status updated to ${statusStr}.`);
        this.loadComplaints();
      },
      error: (err) => {
        this.showError('Status update failed.');
      }
    });
  }

  assignToMe(id: number) {
    this.clearMessages();
    const headers = this.getHeaders();

    this.http.put<any>(`${this.API_URL}/admin/complaints/${id}/assign`, {}, { headers }).subscribe({
      next: (res) => {
        this.showSuccess(`Complaint #${id} successfully assigned to you.`);
        this.loadComplaints();
      },
      error: (err) => {
        this.showError(err.error?.message || 'Assignment failed.');
      }
    });
  }
}
