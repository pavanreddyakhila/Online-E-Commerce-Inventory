CREATE DATABASE ECommerceDB;
USE ECommerceDB;

CREATE TABLE Users (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100),
    Email NVARCHAR(100),
    Password NVARCHAR(100),
    Role NVARCHAR(50)
);

CREATE TABLE Products (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100),
    Description NVARCHAR(255),
    Price DECIMAL(10,2),
    Stock INT
);

CREATE TABLE Orders (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    UserId INT FOREIGN KEY REFERENCES Users(Id),
    OrderDate DATETIME,
    TotalAmount DECIMAL(10,2)
);

CREATE TABLE OrderItems (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    OrderId INT FOREIGN KEY REFERENCES Orders(Id),
    ProductId INT FOREIGN KEY REFERENCES Products(Id),
    Quantity INT,
    Price DECIMAL(10,2)
);

-- Sample Data
INSERT INTO Users (Name, Email, Password, Role)
VALUES ('Admin User', 'admin@example.com', 'admin123', 'Admin'),
       ('Customer One', 'customer1@example.com', 'cust123', 'Customer');

INSERT INTO Products (Name, Description, Price, Stock)
VALUES ('Laptop', 'High performance laptop', 85000, 10),
       ('Smartphone', 'Latest Android smartphone', 35000, 20);
