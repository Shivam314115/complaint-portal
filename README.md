# 📋 Complaint Management Portal

A production-ready Spring Boot application for managing complaints with Role-Based Access Control (RBAC), JWT-based security, and comprehensive API documentation.

---

## ✨ Features

### 🔐 Authentication & Security
- **JWT-based Authentication**: Stateless token-based authentication
- **Role-Based Access Control (RBAC)**: Two roles - USER and ADMIN
- **Spring Security Integration**: Complete security configuration
- **Password Encryption**: BCrypt password encoding
- **Stateless Sessions**: No session storage required

### 🎯 Complaint Management
- **Create Complaints**: Users can raise new complaints
- **View Complaints**: 
  - Users see only their complaints
  - Admins see all complaints
- **Manage Complaints**:
  - Admins can assign complaints to themselves
  - Admins can update complaint status (OPEN, IN_PROGRESS, CLOSED)
  - Track priority levels (LOW, MEDIUM, HIGH)

### 📊 Admin Features
- View all complaints with pagination
- Assign complaints to process
- Update complaint status
- User management capabilities

### 📚 API Documentation
- **Swagger UI Integration**: Interactive API documentation
- **OpenAPI 3.0 Support**: Auto-generated API specifications
- **Comprehensive Endpoint Documentation**: All endpoints documented

---

## 🛠️ Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Language** | Java | 21 (JDK 21) |
| **Framework** | Spring Boot | 3.4.1 |
| **Security** | Spring Security | 6.x |
| **Database** | Spring Data JPA | 3.x |
| **Database System** | MySQL | 8.x |
| **ORM** | Hibernate | 6.x |
| **Build Tool** | Gradle | 9.5.1 |
| **Authentication** | JWT (jjwt) | 0.12.6 |
| **Documentation** | SpringDoc OpenAPI | 2.7.0 |
| **Utilities** | Lombok | 1.18.x |
| **Email** | Spring Mail | 6.x |
| **Validation** | Spring Validation | 6.x |
| **Caching** | Spring Cache | 6.x |

---

## 📋 Prerequisites

### System Requirements
- **JDK**: Java Development Kit 21 or higher
- **MySQL**: MySQL Server 8.0 or higher
- **Build Tool**: Gradle 9.5.1 (included via Gradle Wrapper)
- **RAM**: Minimum 2GB
- **Disk Space**: Minimum 500MB

### Installation Prerequisites
```bash
# Verify Java installation
java -version

# Expected output: Java 21.x.x

# Verify MySQL is running
mysql --version
```

---

## 🚀 Getting Started

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd Complaint_Management_Portal
```

### Step 2: Configure Database
Edit `src/main/resources/application.properties`:

```properties
# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/ComplaintManagement?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=your_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false

# JWT Configuration
app.jwt.secret=yourVeryLongSecretKeyThatIsAtLeast32CharactersLongForHS256
app.jwt.expiration-ms=86400000

# Server Configuration
server.port=8080
```

### Step 3: Build the Application
```bash
# Using Gradle Wrapper
./gradlew clean build

# Or on Windows
gradlew.bat clean build
```

### Step 4: Run the Application
```bash
# Using Gradle
./gradlew bootRun

# Or run the built JAR
java -jar build/libs/Complaint_Management_Portal-0.0.1-SNAPSHOT.jar
```

### Step 5: Verify Application Start
```
Expected output:
Started ComplaintManagementPortalApplication in X.XXX seconds
Tomcat started on port(s): 8080
```

---

## 📚 API Documentation

### Swagger UI
Once the application is running, access the interactive API documentation:

**URL**: `http://localhost:8080/swagger-ui/index.html`

### API Endpoints Overview

#### 🔐 Authentication Endpoints (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|----------------|
| POST | `/api/auth/register` | Register new user | ❌ No |
| POST | `/api/auth/login` | User login (returns JWT) | ❌ No |

#### 🎯 Complaint Endpoints (`/api/complaints`)
| Method | Endpoint | Description | Role Required |
|--------|----------|-------------|----------------|
| POST | `/api/complaints` | Create complaint | USER |
| GET | `/api/complaints` | Get user's complaints | USER |

#### 👨‍💼 Admin Endpoints (`/api/admin`)
| Method | Endpoint | Description | Role Required |
|--------|----------|-------------|----------------|
| GET | `/api/admin/complaints` | Get all complaints (paginated) | ADMIN |
| PUT | `/api/admin/complaints/{id}/status` | Update complaint status | ADMIN |
| PUT | `/api/admin/complaints/{id}/assign` | Assign complaint to admin | ADMIN |

---

## 🔑 User Registration & Login

### Register New User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password@123",
    "role": "ROLE_USER"
  }'
```

### Register Admin User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "AdminPass@123",
    "role": "ROLE_ADMIN"
  }'
```

### Login User
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password@123"
  }'
```

**Response**:
```json
{
  "jwt": "eyJhbGciOiJIUzI1NiJ9...",
  "id": 1,
  "username": "John Doe",
  "email": "john@example.com",
  "role": "ROLE_USER"
}
```

### Using JWT Token
Include the token in subsequent requests:
```bash
curl -X GET http://localhost:8080/api/complaints \
  -H "Authorization: Bearer <your_jwt_token>"
```

---

## 📁 Project Structure

```
Complaint_Management_Portal/
├── src/main/java/com/Internship/Complaint_Management_Portal/
│   ├── ComplaintManagementPortalApplication.java    # Main Spring Boot Application
│   │
│   ├── config/                                      # Configuration Classes
│   │   └── OpenApiConfig.java                       # Swagger/OpenAPI Configuration
│   │
│   ├── controller/                                  # REST API Controllers
│   │   ├── AuthController.java                      # Authentication endpoints
│   │   ├── ComplaintController.java                 # Complaint user endpoints
│   │   └── AdminController.java                     # Admin management endpoints
│   │
│   ├── service/                                     # Business Logic Layer
│   │   └── ComplaintService.java                    # Complaint operations
│   │
│   ├── repository/                                  # Data Access Layer
│   │   ├── UserRepository.java                      # User database operations
│   │   └── ComplaintRepository.java                 # Complaint database operations
│   │
│   ├── model/                                       # Entity Classes
│   │   ├── User.java                                # User entity
│   │   ├── Complaint.java                           # Complaint entity
│   │   ├── Role.java                                # Role enumeration
│   │   ├── Status.java                              # Status enumeration
│   │   └── Priority.java                            # Priority enumeration
│   │
│   ├── dto/                                         # Data Transfer Objects
│   │   ├── JwtResponse.java                         # JWT response
│   │   ├── LoginRequest.java                        # Login request
│   │   ├── RegisterRequest.java                     # Registration request
│   │   ├── ComplaintRequest.java                    # Create complaint request
│   │   ├── ComplaintDTO.java                        # Complaint response
│   │   └── MessageResponse.java                     # Generic response
│   │
│   ├── security/                                    # Security Configuration
│   │   ├── WebSecurityConfig.java                   # Spring Security setup
│   │   ├── jwt/                                     # JWT Handling
│   │   │   ├── JwtUtils.java                        # Token generation & validation
│   │   │   ├── AuthTokenFilter.java                 # JWT request filter
│   │   │   └── AuthEntryPointJwt.java               # JWT error handling
│   │   └── services/                                # Security Services
│   │       ├── UserDetailsServiceImpl.java           # Load user details
│   │       └── UserDetailsImpl.java                  # User details wrapper
│   │
│   └── exception/                                   # Exception Handling
│       └── GlobalExceptionHandler.java              # Centralized error handling
│
├── src/main/resources/
│   ├── application.properties                       # Application configuration
│   ├── static/                                      # Static resources (CSS, JS)
│   └── templates/                                   # HTML templates
│
├── build.gradle                                     # Gradle build configuration
├── settings.gradle                                  # Gradle settings
├── gradlew & gradlew.bat                           # Gradle wrapper scripts
└── README.md                                        # This file
```

---

## 🔒 Security Architecture

### JWT Flow
```
1. User Login
   ↓
2. Credentials Verified (BCrypt)
   ↓
3. JWT Token Generated
   ↓
4. Token sent to Client
   ↓
5. Client includes Token in Authorization Header
   ↓
6. AuthTokenFilter validates Token
   ↓
7. Request Processed
```

### Authentication Flow
- **Login**: Username/Password → JWT Token
- **Subsequent Requests**: JWT Token in `Authorization: Bearer` header
- **Token Validation**: Signature verification using secret key
- **Token Expiration**: 24 hours (configurable)

### Role-Based Access Control
- **ROLE_USER**: Can create and view own complaints
- **ROLE_ADMIN**: Can view all complaints, assign, and update status

---

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('ROLE_USER', 'ROLE_ADMIN') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Complaints Table
```sql
CREATE TABLE complaints (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    priority ENUM('LOW', 'MEDIUM', 'HIGH') NOT NULL,
    status ENUM('OPEN', 'IN_PROGRESS', 'CLOSED') NOT NULL,
    user_id BIGINT NOT NULL,
    admin_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (admin_id) REFERENCES users(id)
);
```

---

## ⚙️ Configuration

### application.properties
```properties
# Application Name
spring.application.name=Complaint_Management_Portal

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/ComplaintManagement?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=your_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

# JWT Configuration
app.jwt.secret=yourVeryLongSecretKeyThatIsAtLeast32CharactersLongForHS256
app.jwt.expiration-ms=86400000

# Server Configuration
server.port=8080

# Logging
logging.level.org.springframework.security=DEBUG
logging.level.com.Internship=INFO
```

---

## 🧪 Testing the Application

### Health Check
```bash
curl http://localhost:8080/swagger-ui/index.html
```

### Create a Complaint
```bash
curl -X POST http://localhost:8080/api/complaints \
  -H "Authorization: Bearer <jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Issue with Service",
    "description": "Detailed description of the complaint",
    "category": "Technical",
    "priority": "HIGH"
  }'
```

### View User Complaints
```bash
curl -X GET http://localhost:8080/api/complaints \
  -H "Authorization: Bearer <jwt_token>"
```

### Admin: View All Complaints
```bash
curl -X GET "http://localhost:8080/api/admin/complaints?page=0&size=10" \
  -H "Authorization: Bearer <admin_jwt_token>"
```

### Admin: Update Complaint Status
```bash
curl -X PUT http://localhost:8080/api/admin/complaints/1/status \
  -H "Authorization: Bearer <admin_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{"status": "IN_PROGRESS"}'
```

---

## 🐛 Troubleshooting

### Issue: Connection to MySQL fails
**Solution**: Verify MySQL is running and credentials are correct in `application.properties`

### Issue: Port 8080 already in use
**Solution**: Change port in `application.properties`: `server.port=8081`

### Issue: JWT token invalid
**Solution**: Ensure token is included with `Bearer ` prefix in Authorization header

### Issue: Access denied error
**Solution**: Verify user role matches endpoint requirements (ROLE_USER or ROLE_ADMIN)

---

## 📈 Recent Updates & Fixes

### Version 1.0 (Latest)
✅ Fixed Java version compatibility (Java 21)
✅ Fixed AuthTokenFilter dependency injection
✅ Fixed logger error messages
✅ Fixed UserDetailsImpl username mapping
✅ Comprehensive project documentation
✅ Verified Spring Boot best practices compliance

---

## 📞 Support & Documentation

- **Swagger UI**: `http://localhost:8080/swagger-ui/index.html`
- **API Docs**: `http://localhost:8080/v3/api-docs`
- **Spring Boot Docs**: https://spring.io/projects/spring-boot
- **Spring Security Docs**: https://spring.io/projects/spring-security

---

## 📝 License

This project is part of an internship program.

---

## ✅ Checklist for Deployment

- [ ] Update JWT secret key in `application.properties`
- [ ] Configure MySQL database credentials
- [ ] Change server port if needed
- [ ] Set appropriate logging levels
- [ ] Configure mail settings for notifications
- [ ] Test all API endpoints
- [ ] Verify JWT token expiration time
- [ ] Run security validation tests
- [ ] Build production JAR: `./gradlew build`
- [ ] Deploy using: `java -jar build/libs/Complaint_Management_Portal-0.0.1-SNAPSHOT.jar`

---

**Last Updated**: 2026-07-03
**Status**: ✅ Production Ready
