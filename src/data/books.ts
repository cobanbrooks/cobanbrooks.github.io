// The books on the bookshelf page. They are shelved alphabetically by the
// author's last name, so the order here doesn't matter.
//
// To add a book, copy a line and change the title and author. The rest is
// optional:
//   spine  a photo of the spine: put it in src/assets/books/ and give its
//          file name here, e.g. 'double-helix.jpg'. Crop it tight to the
//          spine, standing upright. Its proportions set the book's thickness.
//   height how tall the book is next to the others, from 0.8 (short) to 1
//          (tall). Real heights work too: give them all in cm, say.
// Without a photo the spine is drawn in the palette instead, using:
//   color  'red' | 'navy' | 'green' | 'cream' (picked for you if left out)
//   width  how thick the book is, from 0.7 (thin) to 1.5 (thick)

export type Book = {
	title: string;
	author: string;
	spine?: string;
	color?: 'red' | 'navy' | 'green' | 'cream';
	height?: number;
	width?: number;
};

export const books: Book[] = [
	{ title: 'Life and Energy', author: 'Isaac Asimov', spine: 'life-and-energy.jpg', height: 0.95 },
	{ title: 'The Plague', author: 'Albert Camus', spine: 'the-plague.jpg', height: 0.79 },
	{ title: 'The Myth of Sisyphus', author: 'Albert Camus', spine: 'the-myth-of-sisyphus.jpg', height: 0.81 },
	{ title: 'Ishmael', author: 'Daniel Quinn', spine: 'ishmael.jpg', height: 0.82 },
	{ title: 'Gödel, Escher, Bach', author: 'Douglas R. Hofstadter', spine: 'godel-escher-bach.jpg', height: 0.94 },
	{ title: 'Letters to a Young Scientist', author: 'Edward O. Wilson', spine: 'letters-to-a-young-scientist.jpg', height: 0.86 },
	{ title: 'Zen and the Art of Motorcycle Maintenance', author: 'Robert M. Pirsig', spine: 'zen-and-the-art-of-motorcycle-maintenance.jpg', height: 0.83 },
	{ title: 'Infinite Jest', author: 'David Foster Wallace', spine: 'infinite-jest.jpg', height: 0.92 },
	{ title: 'A Confederacy of Dunces', author: 'John Kennedy Toole', spine: 'a-confederacy-of-dunces.jpg', height: 0.79 },
	{ title: 'Permutation City', author: 'Greg Egan', spine: 'permutation-city.jpg', height: 0.84 },
	{ title: 'Fear and Loathing: On the Campaign Trail \'72', author: 'Hunter S. Thompson', spine: 'fear-and-loathing-campaign-trail-72.jpg', height: 0.95 },
	{ title: 'The Art of Doing Science and Engineering', author: 'Richard W. Hamming', spine: 'the-art-of-doing-science-and-engineering.jpg', height: 0.93 },
	{ title: 'Manufacturing Consent', author: 'Edward S. Herman and Noam Chomsky', spine: 'manufacturing-consent.jpg', height: 0.92 },
];
