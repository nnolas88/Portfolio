// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Nikhil - Data Analyst',
			description: 'Portfolio of Nikhil - MS Business Analytics graduate specializing in data-driven solutions',
			social: [
				{ icon: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/nikhil2003' },
				{ icon: 'email', label: 'Email', href: 'mailto:nikhil.chauhan0603@gmail.com' }
			],
			sidebar: [
				{
					label: 'About',
					items: [
						{ label: 'Home', slug: 'index' },
					],
				},
				{
					label: 'Professional',
					items: [
						{ label: 'Experience', slug: 'experience' },
						{ label: 'Projects & Skills', slug: 'projects' },
					],
				},
				{
					label: 'Connect',
					items: [
						{ label: 'Contact', slug: 'contact' },
					],
				},
			],
			customCss: [
				'./src/styles/custom.css',
			],
		}),
	],
});
