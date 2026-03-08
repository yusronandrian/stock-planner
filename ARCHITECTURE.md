# Domain-Driven Design Architecture

## Overview
StokCerdas follows Domain-Driven Design (DDD) principles to separate business logic from infrastructure and presentation concerns.

## Layer Structure

### 1. Domain Layer (`/domain`)
**Purpose**: Core business logic and entities

**Files**:
- `Product.js` - Product entity with business methods
- `Ingredient.js` - Ingredient value object
- `ForecastService.js` - Domain service for forecast calculations

**Responsibilities**:
- Business rules and validations
- Domain calculations (HPP, average sales, forecast)
- No dependencies on other layers

### 2. Application Layer (`/application`)
**Purpose**: Use case orchestration

**Files**:
- `ProductService.js` - Application service for product operations

**Responsibilities**:
- Coordinate domain objects
- Transaction management
- Use case implementation (CRUD operations)

### 3. Infrastructure Layer (`/infrastructure`)
**Purpose**: Data access and external services

**Files**:
- `ProductRepository.js` - Data persistence abstraction

**Responsibilities**:
- Database/storage operations
- External API calls
- Data mapping

### 4. Presentation Layer (`/presentation`)
**Purpose**: UI components and utilities

**Files**:
- `components/Icon.jsx` - Reusable UI components
- `theme.js` - Design system configuration
- `utils.js` - Presentation helpers (formatting, constants)

**Responsibilities**:
- User interface rendering
- User input handling
- Display formatting

### 5. Data Layer (`/data`)
**Purpose**: Initial data and fixtures

**Files**:
- `initialData.js` - Sample product data

## Dependency Flow

```
Presentation → Application → Domain
                ↓
         Infrastructure
```

**Rules**:
- Domain layer has NO dependencies
- Application depends on Domain
- Infrastructure depends on Domain
- Presentation depends on Application and Domain

## Key Patterns

### 1. Entity Pattern
```javascript
class Product {
  calculateHPP() { /* business logic */ }
  getAverageDailySales() { /* business logic */ }
}
```

### 2. Repository Pattern
```javascript
class ProductRepository {
  findAll() { /* data access */ }
  save(product) { /* data access */ }
}
```

### 3. Service Pattern
```javascript
class ForecastService {
  calculateForecast(products, days, buffer) { /* domain logic */ }
}
```

## Benefits

1. **Separation of Concerns**: Each layer has clear responsibilities
2. **Testability**: Business logic isolated from UI and data access
3. **Maintainability**: Changes in one layer don't affect others
4. **Scalability**: Easy to add new features following established patterns
5. **Reusability**: Domain logic can be used in different contexts

## Future Enhancements

- Add validation layer
- Implement event sourcing for audit trail
- Add aggregate roots for complex operations
- Implement CQRS for read/write separation
