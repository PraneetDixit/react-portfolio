import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import Carousel from './Components/Projects/Carousel';
import projects from './Data/projects';
import gallery from './Data/gallery';

test('switches between hardware and software projects', () => {
  render(<App />);
  const details = (list) => screen.queryByRole('button', { name: `Details: ${list[0].name}` });
  expect(details(projects.hardware)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: 'Software' }));
  expect(screen.getByRole('heading', { name: projects.software[0].name })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /^Details:/ })).not.toBeInTheDocument();
});

test('opens a project modal, steps through its carousel and closes it', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Details: Polarix' }));
  fireEvent.click(screen.getByRole('button', { name: 'Next image' }));
  expect(screen.getByRole('button', { name: 'Show image 2' })).toHaveAttribute('aria-current', 'true');
  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('button', { name: 'Next image' })).not.toBeInTheDocument();
});

test('every gallery entry matches a hardware project', () => {
  const names = projects.hardware.map((project) => project.name);
  Object.keys(gallery).forEach((key) => expect(names).toContain(key));
});

test('shows a single image without carousel controls', () => {
  render(<Carousel slides={[{ src: 'only.png' }]} label="Sample" />);
  expect(screen.getByRole('img', { name: 'Sample' })).toBeInTheDocument();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});
