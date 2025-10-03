INSERT INTO authors (first_name, last_name) VALUES
    ('Лев', 'Толстой'),
    ('Фёдор', 'Достоевский')
ON CONFLICT DO NOTHING;

INSERT INTO books (title, publication_year, author_id) VALUES
    ('Война и мир', 1869, 1),
    ('Преступление и наказание', 1866, 2)
ON CONFLICT DO NOTHING;

INSERT INTO readers (first_name, last_name, email) VALUES
    ('Иван', 'Петров', 'ivan@mail.com'),
    ('Мария', 'Сидорова', 'maria@mail.com'),
    ('Алексей', 'Козлов', 'alex@mail.com');


INSERT INTO book_loans (book_id, reader_id, loan_date) VALUES
    (1, 1, '2024-01-15'),
    (2, 2, '2024-01-10'),

UPDATE book_loans SET return_date = '2024-01-20' WHERE loan_id = 1;