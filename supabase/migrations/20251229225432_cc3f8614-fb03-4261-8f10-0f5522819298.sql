-- Make title and category columns optional with default empty strings
ALTER TABLE projects 
  ALTER COLUMN title_he SET DEFAULT '',
  ALTER COLUMN title_ar SET DEFAULT '',
  ALTER COLUMN category_he SET DEFAULT '',
  ALTER COLUMN category_ar SET DEFAULT '';