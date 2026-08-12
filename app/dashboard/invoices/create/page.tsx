import { fetchCustomers } from '@/app/_lib/data';
import Breadcrumbs from '@/app/_ui/invoices/breadcrumbs';
import Form from '@/app/_ui/invoices/create-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Create',
};

export default async function Page() {
	const customers = await fetchCustomers();

	return (
		<main>
			<Breadcrumbs
				breadcrumbs={[
					{ label: 'Invoices', href: '/dashboard/invoices' },
					{
						label: 'Create Invoice',
						href: '/dashboard/invoices/create',
						active: true,
					},
				]}
			/>

			<Form customers={customers} />
		</main>
	);
}
