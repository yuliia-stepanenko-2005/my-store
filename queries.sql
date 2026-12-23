CREATE TABLE categories(
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL
);

CREATE TABLE products(
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    price MONEY NOT NULL,
    category_id INT REFERENCES categories(id)
);

INSERT INTO categories (name)
VALUES ('Phones'), ('Laptops'), ('TV');

ALTER TABLE products
ADD COLUMN image_url TEXT;