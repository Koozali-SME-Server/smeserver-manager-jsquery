//Additional JS for dataTable usesetup in SMEServer
// Options for the initial dataTable call found here: https://datatables.net/reference/option/

// Shared options for all SME DataTables
var smeTableOptions = {
	"autoWidth": false,
	"stateSave": true,
	"retrieve": true,
	"responsive": true,
	"language": {
		"emptyTable": "No record found.",
		"processing": '" style="color: rgba(42, 43, 43, 1)">Loading... ',
		"error": function (xhr, error, thrown) {alert("Error occurred while loading data. Please try again.");}
	},
	"buttons": ['copy', 'csv', 'excel', 'pdf', 'print'],
	"headerCallback": function( thead, data, start, end, display ) {
		setup_table_row_buttons();
	},
	"layout": {
		"topStart": 'buttons',
		"topEnd": 'search',
		"bottomStart": 'pageLength',
		"bottomEnd": 'paging'
	}
};

$(window).on('pageshow', function(){ 
   //alert('page show'); 
	// Paginated tables
	$('.TableSort').DataTable($.extend({}, smeTableOptions));

	// No-paging variant: same facilities but no page splitting
	$('.TableSortNoPaging').DataTable($.extend({}, smeTableOptions, {
		"paging": false,
		"layout": {
			"topStart": 'buttons',
			"topEnd": 'search',
			"bottomStart": null,
			"bottomEnd": 'info'
		}
	}));
});

 function setup_table_row_buttons(){
 	$(".sme-modify-button").button({"icon": "ui-icon-pencil"});
	$(".sme-remove-button").button({"icon": "ui-icon-trash"});
	$(".sme-password-button").button({"icon": "ui-icon-refresh"});
	$(".sme-lock-button").button({"icon": "ui-icon-key"});
	$(".sme-email-button").button({"icon": "ui-icon-mail-closed"});
	
 }
