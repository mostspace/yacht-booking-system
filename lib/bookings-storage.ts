import { Booking } from '@/types/booking';
import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'bookings.json');

function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

function initializeDataFile() {
  ensureDataDirectory();
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
  }
}

export function getAllBookings(): Booking[] {
  try {
    initializeDataFile();
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data) as Booking[];
  } catch (error) {
    console.error('Error reading bookings:', error);
    return [];
  }
}

export function saveBooking(booking: Booking): void {
  try {
    initializeDataFile();
    const bookings = getAllBookings();
    bookings.push(booking);
    fs.writeFileSync(DATA_FILE, JSON.stringify(bookings, null, 2));
  } catch (error) {
    console.error('Error saving booking:', error);
    throw new Error('Failed to save booking');
  }
}

