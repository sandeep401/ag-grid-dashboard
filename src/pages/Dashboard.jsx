
import React, { useMemo, useCallback } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css'; // Core grid CSS
import 'ag-grid-community/styles/ag-theme-alpine.css'; // Theme
import employeeData from '../data/employeeData';

/**
 * A custom cell renderer for displaying boolean values as active/inactive.
 * It returns a span element with a bold font and a background color
 * that changes depending on the value of the cell.
 */
const StatusCellRenderer = (props) => {
    // Determine style based on the boolean value
    const isActive = props.value;
    const color = isActive ? 'white' : '#7f0000';
    const backgroundColor = isActive ? '#008000' : '#ffcccb';
    const text = isActive ? 'Active' : 'Inactive';

    return (
        <span
            style={{
                display: 'inline-block',
                padding: '2px 8px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 'bold',
                textAlign: 'center',
                color: color,
                backgroundColor: backgroundColor,
                minWidth: '70px',
                lineHeight: '1.4',
                marginTop: '4px' // Center vertically in cell
            }}
        >
            {text}
        </span>
    );
};

const Dashboard = () => {
    //  Row Data 
    // const rowData = useMemo(() => employeeData, []);
    //If rowdata is mutable then recommended to use useState hook
    const [rowData,setRowData] = React.useState(employeeData);

    //  Column Definitions (ColDef) with Grouping
    // const colDefs = useMemo(() => [
    //     // Personnel Information Group
    //     {
    //         headerName: 'Personnel Info',
    //         marryChildren: true, // Group columns together
    //         children: [
    //             { field: 'id', headerName: 'ID', maxWidth: 80, sortable: true, filter: true },
    //             { field: 'firstName', headerName: 'First Name', sortable: true, filter: true, flex: 1 },
    //             { field: 'lastName', headerName: 'Last Name', sortable: true, filter: true, flex: 1 },
    //             { field: 'age', headerName: 'Age', maxWidth: 90, sortable: true, filter: 'agNumberColumnFilter' },
    //             { field: 'email', headerName: 'Email', filter: true, width: 200, hide: true }, // Hidden by default for clean view
    //         ]
    //     },
    //     // Role & Contact Group
    //     {
    //         headerName: 'Role & Contact',
    //         marryChildren: true,
    //         children: [
    //             { field: 'department', headerName: 'Department', sortable: true, filter: true, flex: 1 }, 
    //             { field: 'position', headerName: 'Position', sortable: true, filter: true, flex: 1 },
    //             { field: 'location', headerName: 'Location', sortable: true, filter: true, flex: 1 },
    //             { field: 'manager', headerName: 'Manager', sortable: true, filter: true, flex: 1 },
    //         ]
    //     },
    //     // Financial & Performance Group
    //     {
    //         headerName: 'Performance Data',
    //         marryChildren: true,
    //         children: [
    //             {
    //                 field: 'salary',
    //                 headerName: 'Salary',
    //                 sortable: true,
    //                 filter: 'agNumberColumnFilter',
    //                 flex: 1,
    //                 // Value Formatter for currency
    //                 valueFormatter: (params) => {
    //                     return params.value != null ? '$' + params.value.toLocaleString() : '';
    //                 }
    //             },
    //             { field: 'hireDate', headerName: 'Hire Date', sortable: true, filter: 'agDateColumnFilter' },
    //             {
    //                 field: 'performanceRating',
    //                 headerName: 'Rating',
    //                 sortable: true,
    //                 filter: 'agNumberColumnFilter',
    //                 maxWidth: 100,
    //                 // Cell Style for visual cue on performance
    //                 cellStyle: (params) => {
    //                     if (params.value >= 4.5) return { backgroundColor: '#e6ffe6' };
    //                     if (params.value < 4.0) return { backgroundColor: '#ffe6e6' };
    //                     return null;
    //                 }
    //             },
    //             {
    //                 field: 'projectsCompleted',
    //                 headerName: 'Projects',
    //                 sortable: true,
    //                 filter: 'agNumberColumnFilter',
    //                 maxWidth: 120,
    //             },
    //             {
    //                 field: 'isActive',
    //                 headerName: 'Active',
    //                 sortable: true,
    //                 filter: 'agBooleanColumnFilter',
    //                 maxWidth: 100,
    //                 valueFormatter: (params) => params.value ? '✅ Yes' : '❌ No',
    //             }
    //         ]
    //     }
    // ], []);

    //If colDefs is mutable then recommended to use useState hook
    const [colDefs,setColDefs] = React.useState([
        // Personnel Information Group
        {
            headerName: 'Personnel Info',
            marryChildren: true, // Group columns together
            children: [
                { field: 'id', headerName: 'ID', maxWidth: 80, sortable: true, filter: true },
                { field: 'firstName', headerName: 'First Name', sortable: true, filter: true, flex: 1 },
                { field: 'lastName', headerName: 'Last Name', sortable: true, filter: true, flex: 1 },
                { field: 'age', headerName: 'Age', maxWidth: 90, sortable: true, filter: 'agNumberColumnFilter' },
                { field: 'email', headerName: 'Email', filter: true, width: 200, hide: true }, // Hidden by default for clean view
            ]
        },
        // Role & Contact Group
        {
            headerName: 'Role & Contact',
            marryChildren: true,
            children: [
                { field: 'department', headerName: 'Department', sortable: true, filter: true, flex: 1 }, 
                { field: 'position', headerName: 'Position', sortable: true, filter: true, flex: 1 },
                { field: 'location', headerName: 'Location', sortable: true, filter: true, flex: 1 },
                { field: 'manager', headerName: 'Manager', sortable: true, filter: true, flex: 1 },
            ]
        },
        // Financial & Performance Group
        {
            headerName: 'Performance Data',
            marryChildren: true,
            children: [
                {
                    field: 'salary',
                    headerName: 'Salary',
                    sortable: true,
                    filter: 'agNumberColumnFilter',
                    flex: 1,
                    // Value Formatter for currency
                    valueFormatter: (params) => {
                        return params.value != null ? '$' + params.value.toLocaleString() : '';
                    }
                },
                { field: 'hireDate', headerName: 'Hire Date', sortable: true, filter: 'agDateColumnFilter' },
                {
                    field: 'performanceRating',
                    headerName: 'Rating',
                    sortable: true,
                    filter: 'agNumberColumnFilter',
                    maxWidth: 100,
                    // Cell Style for visual cue on performance
                    cellStyle: (params) => {
                        if (params.value >= 4.5) return { backgroundColor: '#e6ffe6' };
                        if (params.value < 4.0) return { backgroundColor: '#ffe6e6' };
                        return null;
                    }
                },
                {
                    field: 'projectsCompleted',
                    headerName: 'Projects',
                    sortable: true,
                    filter: 'agNumberColumnFilter',
                    maxWidth: 120,
                },
                {
                    field: 'isActive',
                    headerName: 'Status',
                    sortable: true,
                    filter: 'agBooleanColumnFilter',
                    maxWidth: 100,
                    cellRenderer: StatusCellRenderer,
                }
            ]
        }
    ])

    //  Default Grid Properties
    const defaultColDef = useMemo(() => ({
        resizable: true, // Allow resizing columns
        floatingFilter: true, // Show filter inputs below headers
        
    }), []);

    //  Grid Options for enhanced functionality
    const gridOptions = useMemo(() => ({
        pagination: true, // Enable pagination
        paginationPageSize: 10, // Show 10 rows per page
        animateRows: true, // Smooth row transitions on sort/filter
        suppressCellFocus: true, // Suppress focus border for a cleaner look
        // domLayout: 'autoHeight', // Adjust grid height automatically
        enableCellTextSelection: true, // Allow text selection within cells
    }), []);

    //  Cleanup when grid is ready (optional, but good practice)
    const onGridReady = useCallback((params) => {
        // Optional: Auto-size columns for better fit on load
        // params.api.sizeColumnsToFit();
    }, []);


    return (
        <div style={{ height: '100%', width: '100%' }}>
            <header style={{ padding: '20px', backgroundColor: '#f5f7fa', borderBottom: '1px solid #ddd' }}>
                <h1 style={{ margin: 0, color: '#333' }}>💼 Employee Performance Dashboard</h1>
                <p style={{ margin: '5px 0 0 0', color: '#666' }}>Interactive table for efficient data analysis of 20 employees. Features: Sorting, Filtering, and Pagination.</p>
            </header>
            <main style={{ padding: '20px', flexGrow: 1, overflow: 'hidden' }}>
                <div className="ag-theme-alpine" style={{ height: 400, width: '100%' }}>
                    <AgGridReact
                        rowData={rowData}
                        columnDefs={colDefs}
                        defaultColDef={defaultColDef}
                        gridOptions={gridOptions}
                        onGridReady={onGridReady}
                        // Ensures fast client-side rendering for large datasets
                        rowModelType='clientSide'
                    />
                </div>
            </main>
        </div>
    );
};

export default Dashboard;