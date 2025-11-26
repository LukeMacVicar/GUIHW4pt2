// Luke MacVicar
// luke_macvicar@student.uml.edu


$(document).ready(function() {

    function makeSlider(sliderId, inputId) {
        $(sliderId).slider({
            min: -50,
            max: 50,
            value: 0,
            slide: function(event, ui) {
                $(inputId).val(ui.value);
            }
        });

        $(inputId).on("change keyup", function() {
            var val = parseInt($(this).val());
            if (!isNaN(val) && val >= -50 && val <= 50) {
                $(sliderId).slider("value", val);
            }
        });
    }

    makeSlider("#slider-n1", "#n1");
    makeSlider("#slider-n2", "#n2");
    makeSlider("#slider-n3", "#n3");
    makeSlider("#slider-n4", "#n4");

    var tabCounter = 1;
    var $tabs = $("#tabs").tabs();

    $("#form").validate({
        rules: {
            n1: { required: true, number: true, range: [-50, 50] },
            n2: { required: true, number: true, range: [-50, 50] },
            n3: { required: true, number: true, range: [-50, 50] },
            n4: { required: true, number: true, range: [-50, 50] }
        },
        messages: {
            n1: { required: "Required", range: " -50 to 50" },
            n2: { required: "Required", range: " -50 to 50" },
            n3: { required: "Required", range: " -50 to 50" },
            n4: { required: "Required", range: " -50 to 50" }
        },
        submitHandler: function(form) {
            var minCol = parseInt($("#n1").val());
            var maxCol = parseInt($("#n2").val());
            var minRow = parseInt($("#n3").val());
            var maxRow = parseInt($("#n4").val());

            if (minCol > maxCol || minRow > maxRow) {
                alert("Min values cannot be greater than Max values.");
                return false;
            }

            var tabLabel = minCol + " to " + maxCol + " x " + minRow + " to " + maxRow;
            var tabId = "tabs-" + tabCounter;

            $tabs.find( ".ui-tabs-nav" ).append( "<li><a href='#" + tabId + "'>" + tabLabel + "</a> <span class='ui-icon ui-icon-close' role='presentation'>Remove Tab</span></li>" );
            $tabs.append( "<div id='" + tabId + "'></div>" );
            $tabs.tabs( "refresh" );

            var tableHTML = generateTableHTML(minRow, maxRow, minCol, maxCol);
            
            $("#" + tabId).html(tableHTML);

            var index = $tabs.find( "li" ).length - 1;
            $tabs.tabs("option", "active", index);

            tabCounter++;
            return false;
        }
    });

    $tabs.on("click", "span.ui-icon-close", function() {
        var panelId = $(this).closest("li").remove().attr("aria-controls");
        $("#" + panelId).remove();
        $tabs.tabs("refresh");
    });

    $("#delete-all-tabs").click(function() {
        $("#tabs ul li").remove();
        $("#tabs div").remove();
        $tabs.tabs("refresh");
    });

    function generateTableHTML(minRow, maxRow, minCol, maxCol) {
        var html = '<table class="mult-table"><thead><tr><th></th>';
        for (var c = minCol; c <= maxCol; c++) {
            html += '<th>' + c + '</th>';
        }
        html += '</tr></thead><tbody>';
        for (var r = minRow; r <= maxRow; r++) {
            html += '<tr><th>' + r + '</th>';
            for (var c = minCol; c <= maxCol; c++) {
                html += '<td>' + (r * c) + '</td>';
            }
            html += '</tr>';
        }
        html += '</tbody></table>';
        return html;
    }
});