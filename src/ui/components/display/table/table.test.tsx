import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import Table from './table.component';

describe('<Table />', () => {
  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'role', header: 'Role' },
    {
      key: 'actions',
      header: 'Actions',
      render: (row: { name: string }) => <button>Edit {row.name}</button>
    }
  ];

  const data = [
    { name: 'Alice', role: 'Developer' },
    { name: 'Bob', role: 'Designer' }
  ];

  it('renders table headers and rows correctly', () => {
    const { container } = render(
      <Table columns={columns} data={data} compact />
    );
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Role')).toBeInTheDocument();
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Developer')).toBeInTheDocument();
    expect(screen.getByText('Edit Alice')).toBeInTheDocument();
    expect(container.querySelector('table')).toHaveClass(
      'table-zebra',
      'table-xs'
    );
    expect(container.querySelector('tbody tr')).toHaveClass('row-hover');
  });

  it('applies size, pinRows and pinCols classes', () => {
    const { container } = render(
      <Table
        columns={columns}
        data={data}
        size='lg'
        pinRows
        pinCols
        hover={false}
      />
    );
    expect(container.querySelector('table')).toHaveClass(
      'table-lg',
      'table-pin-rows',
      'table-pin-cols'
    );
    expect(container.querySelector('tbody tr')).not.toHaveClass('row-hover');
  });

  it('supports caption, sortable headers, emptyMessage, loading skeleton, and clickable rows', () => {
    const onSort = jest.fn();
    const onRowClick = jest.fn();
    const sortableColumns = [
      { key: 'name', header: 'Name', sortable: true },
      { key: 'role', header: 'Role' }
    ];

    const { rerender, container } = render(
      <Table
        columns={sortableColumns}
        data={data}
        caption='Team members'
        ariaLabel='Members table'
        sortKey='name'
        sortDirection='asc'
        onSort={onSort}
        onRowClick={onRowClick}
      />
    );

    expect(
      screen.getByRole('region', { name: 'Members table' })
    ).toBeInTheDocument();
    expect(screen.getByText('Team members')).toBeInTheDocument();

    const nameHeader = screen.getByRole('columnheader', { name: /Name/ });
    expect(nameHeader).toHaveAttribute('scope', 'col');
    expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');

    fireEvent.click(screen.getByRole('button', { name: /Name/ }));
    expect(onSort).toHaveBeenCalledWith('name');

    const firstRow = screen.getByText('Alice').closest('tr');
    fireEvent.click(firstRow as HTMLTableRowElement);
    expect(onRowClick).toHaveBeenCalledWith(data[0], 0);

    fireEvent.keyDown(firstRow as HTMLTableRowElement, { key: 'Enter' });
    expect(onRowClick).toHaveBeenCalledTimes(2);

    rerender(
      <Table
        columns={sortableColumns}
        data={[]}
        emptyMessage='No team members found'
      />
    );
    expect(screen.getByText('No team members found')).toBeInTheDocument();

    rerender(
      <Table columns={sortableColumns} data={[]} loading loadingRows={2} />
    );
    expect(container.querySelector('table')).toHaveAttribute(
      'aria-busy',
      'true'
    );
    expect(container.querySelectorAll('.skeleton')).toHaveLength(4);
  });
});
