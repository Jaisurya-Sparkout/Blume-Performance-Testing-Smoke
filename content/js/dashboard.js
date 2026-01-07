/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9743589743589743, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "Route_18_SS_017"], "isController": true}, {"data": [1.0, 500, 1500, "Route_04_SS_03"], "isController": true}, {"data": [1.0, 500, 1500, "Route_17_SS_016"], "isController": true}, {"data": [1.0, 500, 1500, "Route_32_SS_031"], "isController": true}, {"data": [1.0, 500, 1500, "Route_19_SS_018"], "isController": true}, {"data": [1.0, 500, 1500, "Route_31_SS_030"], "isController": true}, {"data": [1.0, 500, 1500, "Route_34_SS_033"], "isController": true}, {"data": [1.0, 500, 1500, "Route_33_SS_032"], "isController": true}, {"data": [1.0, 500, 1500, "Route_35_SS_034"], "isController": true}, {"data": [1.0, 500, 1500, "Route_11_SS_010"], "isController": true}, {"data": [1.0, 500, 1500, "Route_06_SS_05"], "isController": true}, {"data": [1.0, 500, 1500, "Route_13_SS_012"], "isController": true}, {"data": [1.0, 500, 1500, "Route_12_SS_011"], "isController": true}, {"data": [1.0, 500, 1500, "Route_14_SS_013"], "isController": true}, {"data": [1.0, 500, 1500, "Route_16_SS_015"], "isController": true}, {"data": [1.0, 500, 1500, "Route_15_SS_014"], "isController": true}, {"data": [1.0, 500, 1500, "Route_08_SS_07"], "isController": true}, {"data": [0.5, 500, 1500, "Route_01_HomePage"], "isController": true}, {"data": [1.0, 500, 1500, "Route_02_SS_01"], "isController": true}, {"data": [1.0, 500, 1500, "Route_38"], "isController": true}, {"data": [1.0, 500, 1500, "Route_10_SS_09"], "isController": true}, {"data": [1.0, 500, 1500, "Route_05_SS_04"], "isController": true}, {"data": [1.0, 500, 1500, "Route_30_SS_029"], "isController": true}, {"data": [0.5, 500, 1500, "Route_37_SS_036_WebUser API"], "isController": true}, {"data": [1.0, 500, 1500, "Route_24_SS_023"], "isController": true}, {"data": [1.0, 500, 1500, "Route_23_SS_022"], "isController": true}, {"data": [1.0, 500, 1500, "Route_26_SS_025"], "isController": true}, {"data": [1.0, 500, 1500, "Route_25_SS_024"], "isController": true}, {"data": [1.0, 500, 1500, "Route_27_SS_026"], "isController": true}, {"data": [1.0, 500, 1500, "Route_29_SS_028"], "isController": true}, {"data": [1.0, 500, 1500, "Route_28_SS_027"], "isController": true}, {"data": [1.0, 500, 1500, "Route_07_SS_06"], "isController": true}, {"data": [1.0, 500, 1500, "Route_21_SS_020"], "isController": true}, {"data": [1.0, 500, 1500, "Route_03_SS_02"], "isController": true}, {"data": [1.0, 500, 1500, "Route_22_SS_021"], "isController": true}, {"data": [1.0, 500, 1500, "Route_20_SS_019"], "isController": true}, {"data": [1.0, 500, 1500, "Route_37_SS_036"], "isController": true}, {"data": [1.0, 500, 1500, "Route_36_SS_035"], "isController": true}, {"data": [1.0, 500, 1500, "Route_09_SS_08"], "isController": true}, {"data": [0.9743589743589743, 500, 1500, "HTTP Request"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 780, 0, 0.0, 201.10512820512807, 147, 1233, 171.0, 210.0, 568.9499999999999, 704.1899999999999, 46.33755123863839, 684.0051906968456, 11.205261335620508], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Route_18_SS_017", 20, 0, 0.0, 171.4, 155, 236, 166.5, 197.3, 234.09999999999997, 236.0, 2.254791431792559, 34.13498802142052, 0.5504861894024803], "isController": true}, {"data": ["Route_04_SS_03", 20, 0, 0.0, 177.1, 150, 243, 177.5, 198.10000000000002, 240.79999999999995, 243.0, 2.268602540834846, 34.155206974534934, 0.5161956953266787], "isController": true}, {"data": ["Route_17_SS_016", 20, 0, 0.0, 176.20000000000005, 151, 265, 170.5, 203.5, 261.94999999999993, 265.0, 2.254791431792559, 34.44138863444194, 0.5989289740698985], "isController": true}, {"data": ["Route_32_SS_031", 20, 0, 0.0, 173.3, 152, 205, 170.5, 201.10000000000002, 204.85, 205.0, 2.2904260192395784, 34.391395334688504, 0.4943204592304169], "isController": true}, {"data": ["Route_19_SS_018", 20, 0, 0.0, 173.35000000000002, 150, 206, 171.5, 204.0, 205.9, 206.0, 2.256317689530686, 34.10289778175767, 0.5398416347021661], "isController": true}, {"data": ["Route_31_SS_030", 20, 0, 0.0, 169.95000000000002, 154, 199, 166.5, 185.9, 198.35, 199.0, 2.2807617744326603, 34.37479954242217, 0.5122804766792108], "isController": true}, {"data": ["Route_34_SS_033", 20, 0, 0.0, 169.24999999999997, 147, 189, 168.5, 186.60000000000002, 188.9, 189.0, 2.3060071486221605, 34.88759115934509, 0.5584861063069295], "isController": true}, {"data": ["Route_33_SS_032", 20, 0, 0.0, 169.75, 149, 192, 172.5, 184.60000000000002, 191.65, 192.0, 2.300966405890474, 34.667744046249425, 0.5145715888173032], "isController": true}, {"data": ["Route_35_SS_034", 20, 0, 0.0, 169.35, 149, 188, 169.5, 186.5, 187.95, 188.0, 2.297794117647059, 34.68524708467371, 0.540789435891544], "isController": true}, {"data": ["Route_11_SS_010", 20, 0, 0.0, 169.20000000000002, 153, 210, 167.0, 197.20000000000005, 209.45, 210.0, 2.2489598560665693, 33.90658382997863, 0.507333717530642], "isController": true}, {"data": ["Route_06_SS_05", 20, 0, 0.0, 168.60000000000002, 153, 195, 165.5, 191.20000000000002, 194.85, 195.0, 2.2673166307674864, 34.15876353304614, 0.5203314533499603], "isController": true}, {"data": ["Route_13_SS_012", 20, 0, 0.0, 173.4, 151, 208, 172.5, 201.8, 207.75, 208.0, 2.2522522522522523, 34.268215969876124, 0.5784593186936936], "isController": true}, {"data": ["Route_12_SS_011", 20, 0, 0.0, 169.1, 154, 191, 171.0, 189.60000000000002, 190.95, 191.0, 2.2509848058525606, 34.011303285030955, 0.5363674732695555], "isController": true}, {"data": ["Route_14_SS_013", 20, 0, 0.0, 168.8, 151, 200, 168.5, 190.10000000000002, 199.54999999999998, 200.0, 2.2545372562281596, 34.01973424642092, 0.5284071694284748], "isController": true}, {"data": ["Route_16_SS_015", 20, 0, 0.0, 173.10000000000002, 152, 232, 166.5, 200.3, 230.45, 232.0, 2.2583559168925023, 34.51744844596884, 0.6042866418247516], "isController": true}, {"data": ["Route_15_SS_014", 20, 0, 0.0, 172.7, 155, 208, 172.0, 194.5, 207.35, 208.0, 2.256063169768754, 34.17616240129723, 0.5552030456852792], "isController": true}, {"data": ["Route_08_SS_07", 20, 0, 0.0, 171.85000000000002, 152, 223, 162.0, 209.90000000000003, 222.45, 223.0, 2.261931689662972, 34.05642989425469, 0.5014243101108347], "isController": true}, {"data": ["Route_01_HomePage", 20, 0, 0.0, 664.6500000000001, 568, 1233, 625.0, 820.1000000000003, 1212.9999999999998, 1233.0, 2.0098482564566376, 31.00740503466988, 0.41806413928248415], "isController": true}, {"data": ["Route_02_SS_01", 20, 0, 0.0, 178.75, 151, 208, 176.5, 207.0, 207.95, 208.0, 2.271436683702442, 34.02762989778535, 0.4746947756956275], "isController": true}, {"data": ["Route_38", 20, 0, 0.0, 314.15000000000003, 282, 388, 308.5, 356.80000000000007, 386.54999999999995, 388.0, 2.3164234422052354, 36.81507159196201, 1.1299350677553857], "isController": true}, {"data": ["Route_10_SS_09", 20, 0, 0.0, 174.34999999999997, 152, 210, 170.5, 205.00000000000003, 209.8, 210.0, 2.251745102454402, 34.13273949420176, 0.5585383359603693], "isController": true}, {"data": ["Route_05_SS_04", 20, 0, 0.0, 177.5, 158, 240, 173.5, 211.50000000000006, 238.7, 240.0, 2.266032177656923, 34.305381472354405, 0.5532305121232721], "isController": true}, {"data": ["Route_30_SS_029", 20, 0, 0.0, 166.40000000000003, 150, 192, 162.0, 188.20000000000002, 191.85, 192.0, 2.2797218739313805, 34.4898098213268, 0.5521201413427562], "isController": true}, {"data": ["Route_37_SS_036_WebUser API", 20, 0, 0.0, 688.7500000000001, 610, 902, 672.5, 813.0000000000002, 898.0999999999999, 902.0, 2.1829294913774286, 1.260940228661864, 0.5771759372953503], "isController": true}, {"data": ["Route_24_SS_023", 20, 0, 0.0, 168.80000000000004, 151, 186, 167.5, 182.0, 185.8, 186.0, 2.259631680036154, 34.15287644051519, 0.5406345328211501], "isController": true}, {"data": ["Route_23_SS_022", 20, 0, 0.0, 173.05, 155, 193, 173.0, 191.0, 192.9, 193.0, 2.257591150242691, 34.443146623490236, 0.595263291567897], "isController": true}, {"data": ["Route_26_SS_025", 20, 0, 0.0, 169.25000000000003, 152, 195, 168.5, 189.0, 194.7, 195.0, 2.2591212018524796, 33.904798338133965, 0.4809457246131255], "isController": true}, {"data": ["Route_25_SS_024", 20, 0, 0.0, 172.95, 150, 247, 165.0, 219.80000000000007, 245.79999999999998, 247.0, 2.2601423889705052, 33.93590554017403, 0.487784636682111], "isController": true}, {"data": ["Route_27_SS_026", 20, 0, 0.0, 172.35, 147, 213, 170.0, 190.8, 211.89999999999998, 213.0, 2.26090888537192, 33.930855047479085, 0.48132630567488127], "isController": true}, {"data": ["Route_29_SS_028", 20, 0, 0.0, 174.85000000000002, 153, 224, 169.0, 219.50000000000006, 223.9, 224.0, 2.263467632412856, 34.26666743294477, 0.552604402444545], "isController": true}, {"data": ["Route_28_SS_027", 20, 0, 0.0, 171.35000000000002, 154, 214, 170.5, 185.4, 212.59999999999997, 214.0, 2.261420171867933, 34.019245922376754, 0.5123530076888286], "isController": true}, {"data": ["Route_07_SS_06", 20, 0, 0.0, 171.15, 155, 212, 171.5, 193.90000000000003, 211.14999999999998, 212.0, 2.2683452421458545, 34.263199819950096, 0.5382889588295339], "isController": true}, {"data": ["Route_21_SS_020", 20, 0, 0.0, 169.5, 154, 188, 170.5, 185.60000000000002, 187.9, 188.0, 2.2552999548940007, 34.10987010881822, 0.5440030164636896], "isController": true}, {"data": ["Route_03_SS_02", 20, 0, 0.0, 168.99999999999997, 149, 195, 167.5, 188.9, 194.7, 195.0, 2.2719527433829376, 34.1685939807452, 0.5014270703169373], "isController": true}, {"data": ["Route_22_SS_021", 20, 0, 0.0, 169.20000000000002, 154, 202, 165.5, 199.40000000000003, 201.95, 202.0, 2.256063169768754, 34.365746615905245, 0.5838444726452341], "isController": true}, {"data": ["Route_20_SS_019", 20, 0, 0.0, 170.35000000000002, 150, 215, 168.5, 185.60000000000002, 213.54999999999998, 215.0, 2.256317689530686, 34.19753532547382, 0.5552656814079422], "isController": true}, {"data": ["Route_37_SS_036", 20, 0, 0.0, 169.40000000000006, 153, 195, 169.5, 180.0, 194.25, 195.0, 2.3060071486221605, 34.66926362706099, 0.506691023867174], "isController": true}, {"data": ["Route_36_SS_035", 20, 0, 0.0, 168.9, 154, 186, 169.5, 180.70000000000002, 185.75, 186.0, 2.302820955670697, 34.73852637449625, 0.5374748128957973], "isController": true}, {"data": ["Route_09_SS_08", 20, 0, 0.0, 172.04999999999998, 156, 210, 169.0, 194.3, 209.25, 210.0, 2.256826901376664, 33.89747394070187, 0.489273019634394], "isController": true}, {"data": ["HTTP Request", 780, 0, 0.0, 201.10512820512807, 147, 1233, 171.0, 210.0, 568.9499999999999, 704.1899999999999, 46.33755123863839, 684.0051906968456, 11.205261335620508], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 780, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
