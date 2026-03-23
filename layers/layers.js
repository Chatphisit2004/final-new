var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_11_1 = new ol.format.GeoJSON();
var features_11_1 = format_11_1.readFeatures(json_11_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_11_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_11_1.addFeatures(features_11_1);
var lyr_11_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_11_1, 
                style: style_11_1,
                popuplayertitle: 'แผนที่ที่ไม่มีชื่อ- (เลเยอร์ที่ไม่มีชื่อ) (11)',
                interactive: true,
                title: '<img src="styles/legend/11_1.png" /> แผนที่ที่ไม่มีชื่อ- (เลเยอร์ที่ไม่มีชื่อ) (11)'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_11_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_11_1];
lyr_11_1.set('fieldAliases', {'ชื่อ': 'ชื่อ', 'คำอธิบาย': 'คำอธิบาย', });
lyr_11_1.set('fieldImages', {'ชื่อ': 'TextEdit', 'คำอธิบาย': 'TextEdit', });
lyr_11_1.set('fieldLabels', {'ชื่อ': 'no label', 'คำอธิบาย': 'no label', });
lyr_11_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});