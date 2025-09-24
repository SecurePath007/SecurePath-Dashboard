FROM python:3.11-slim

WORKDIR /app

# Copy requirements.txt from the same folder as the Dockerfile
COPY ./requirements.txt /app/requirements.txt

RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["python", "app.py"]