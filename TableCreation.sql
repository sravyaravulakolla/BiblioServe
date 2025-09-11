USE LibMgmtDb
CREATE TABLE Libraries(
LibraryId INT PRIMARY KEY IDENTITY(1, 1),
Name NVARCHAR(100) NOT NULL,
Address NVARCHAR(100) NOT NULL,
MaximumCapacity INT NOT NULL,
CreatedDate DATETIME NOT NULL DEFAULT GETDATE(),
UpdatedDate DATETIME NOT NULL DEFAULT GETDATE()
);
CREATE TABLE Categories(
CategoryId INT PRIMARY KEY IDENTITY(1,1),
Name NVARCHAR(100) NOT NULL
)
CREATE TABLE Books(
BookId INT PRIMARY KEY IDENTITY(1, 1),
Title NVARCHAR(200) NOT NULL,
Author NVARCHAR(100) NOT NULL,
CategoryId INT NOT NULL,
Price DECIMAL(10, 2) NOT NULL,
AvailableCopies INT NOT NULL DEFAULT 1,
LibraryId INT NOT NULL,
CreatedDate DATETIME NOT NULL DEFAULT GETDATE(),
UpdatedDate DATETIME NOT NULL DEFAULT GETDATE(),
CONSTRAINT FK_Books_Libraries
FOREIGN KEY(LibraryId) REFERENCES Libraries(LibraryId),
CONSTRAINT Fk_Books_Categories
FOREIGN KEY(CategoryId) REFERENCES Categories(CategoryId)
)

INSERT INTO Libraries (Name, Address, MaximumCapacity)
VALUES
    ('Central Library', '123 Main Street', 5000),
    ('Children Library', '45 Park Avenue', 2000);

SELECT * FROM dbo.Libraries

INSERT INTO Categories (Name)
VALUES
    ('Science'),
    ('History'),
    ('Fiction');

SELECT * FROM dbo.Categories

INSERT INTO Books (Title, Author, CategoryId, Price, AvailableCopies, LibraryId)
VALUES
    ('A Brief History of Time', 'Stephen Hawking', 1, 350.00, 3, 1),
    ('Sapiens', 'Yuval Noah Harari', 2, 400.00, 2, 1),
    ('Harry Potter and the Philosopher''s Stone', 'J.K. Rowling', 3, 299.00, 4,  2);

SELECT * FROM dbo.Books;

ALTER TABLE Books DROP CONSTRAINT FK_Books_Libraries;

ALTER TABLE Books DROP COLUMN LibraryId;

CREATE TABLE LibraryBooks (
    LibraryBookId INT PRIMARY KEY IDENTITY(1,1),
    LibraryId INT NOT NULL,
    BookId INT NOT NULL,
    AvailableCopies INT NOT NULL DEFAULT 1,
    CONSTRAINT FK_LibraryBooks_Libraries FOREIGN KEY (LibraryId) REFERENCES Libraries(LibraryId),
    CONSTRAINT FK_LibraryBooks_Books FOREIGN KEY (BookId) REFERENCES Books(BookId),
    CONSTRAINT UQ_LibraryBooks UNIQUE (LibraryId, BookId)
);



INSERT INTO LibraryBooks (LibraryId, BookId, AvailableCopies)
VALUES
    (1, 1, 3), 
    (2, 1, 2); 


INSERT INTO LibraryBooks (LibraryId, BookId, AvailableCopies)
VALUES
    (2, 3, 5);

	SELECT * FROM Books

DROP TABLE LibraryBooks;

ALTER TABLE Books
ADD LibraryId INT NOT NULL;


DROP TABLE IF EXISTS Books;

SELECT * FROM Libraries;
SELECT * FROM Categories;

DROP TABLE IF EXISTS Categories;

CREATE TABLE Categories(
    CategoryId INT PRIMARY KEY IDENTITY(1, 1),
    Name NVARCHAR(100) NOT NULL,
    LibraryId INT NOT NULL,
    CreatedDate DATETIME NOT NULL DEFAULT GETDATE(),
    UpdatedDate DATETIME NOT NULL DEFAULT GETDATE(),
    CONSTRAINT FK_Categories_Libraries FOREIGN KEY (LibraryId) REFERENCES Libraries(LibraryId)
);

CREATE TABLE Books(
    BookId INT PRIMARY KEY IDENTITY(1, 1),
    Title NVARCHAR(200) NOT NULL,
    Author NVARCHAR(100) NOT NULL,
    CategoryId INT NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    AvailableCopies INT NOT NULL DEFAULT 1,
    ImageUrl NVARCHAR(MAX),  -- Store image URL
    CreatedDate DATETIME NOT NULL DEFAULT GETDATE(),
    UpdatedDate DATETIME NOT NULL DEFAULT GETDATE(),
    CONSTRAINT FK_Books_Categories FOREIGN KEY (CategoryId) REFERENCES Categories(CategoryId)
);

SELECT * FROM Libraries;

DELETE FROM Libraries;

INSERT INTO Libraries (Name, Address, MaximumCapacity)
VALUES
    ('Grand Knowledge Hub', 'Banjara Hills, Hyderabad', 3000),
    ('Innovators’ Resource Center', 'Hitech City, Hyderabad', 2500),
    ('Heritage Learning Library', 'Kukatpally, Hyderabad', 2000),
    ('Young Minds Library', 'Madhapur, Hyderabad', 1500),
    ('Enterprise Study Center', 'Gachibowli, Hyderabad', 1800);

-- Categories for Grand Knowledge Hub
INSERT INTO Categories (Name, LibraryId)
VALUES
    ('Science & Technology', 1013),
    ('Engineering', 1013),
    ('Mathematics', 1013);

-- Categories for Innovators’ Resource Center
INSERT INTO Categories (Name, LibraryId)
VALUES
    ('Business & Management', 1014),
    ('Entrepreneurship', 1014),
    ('Economics', 1014);

-- Categories for Heritage Learning Library
INSERT INTO Categories (Name, LibraryId)
VALUES
    ('History', 1015),
    ('Cultural Studies', 1015),
    ('Archaeology', 1015);

-- Categories for Young Minds Library
INSERT INTO Categories (Name, LibraryId)
VALUES
    ('Children’s Literature', 1016),
    ('Educational Games', 1016),
    ('Comics & Storybooks', 1016);

-- Categories for Enterprise Study Center
INSERT INTO Categories (Name, LibraryId)
VALUES
    ('Marketing', 1017),
    ('Finance', 1017),
    ('Human Resources', 1017);

	SELECT * FROM Categories;

	SELECT * FROM Books

	SELECT * FROM Libraries
	DELETE FROM Books;

	CREATE TABLE [dbo].[BorrowingRecords] (
    [BorrowingRecordId] INT IDENTITY(1,1) PRIMARY KEY,
    [UserId] NVARCHAR(450) NOT NULL,
    [BookId] INT NOT NULL,
    [BorrowedDate] DATETIME NOT NULL DEFAULT GETDATE(),
    [ReturnedDate] DATETIME NULL,
    
    -- Foreign key constraints
    CONSTRAINT FK_BorrowingRecords_Users FOREIGN KEY (UserId) REFERENCES [AspNetUsers](Id),
    CONSTRAINT FK_BorrowingRecords_Books FOREIGN KEY (BookId) REFERENCES [Books](BookId)
);

DELETE FROM dbo.BorrowingRecords
DELETE FROM dbo.Books WHERE BookId=6;
SELECT * FROM dbo.Categories;
SELECT * FROM dbo.Books;

