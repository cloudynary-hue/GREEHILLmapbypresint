var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_GREEHILLBLANK_1 = new ol.format.GeoJSON();
var features_GREEHILLBLANK_1 = format_GREEHILLBLANK_1.readFeatures(json_GREEHILLBLANK_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GREEHILLBLANK_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GREEHILLBLANK_1.addFeatures(features_GREEHILLBLANK_1);
var lyr_GREEHILLBLANK_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GREEHILLBLANK_1, 
                style: style_GREEHILLBLANK_1,
                popuplayertitle: 'GREEHILL BLANK',
                interactive: true,
                title: '<img src="styles/legend/GREEHILLBLANK_1.png" /> GREEHILL BLANK'
            });
var format_GREEHILLP2_2 = new ol.format.GeoJSON();
var features_GREEHILLP2_2 = format_GREEHILLP2_2.readFeatures(json_GREEHILLP2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GREEHILLP2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GREEHILLP2_2.addFeatures(features_GREEHILLP2_2);
var lyr_GREEHILLP2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GREEHILLP2_2, 
                style: style_GREEHILLP2_2,
                popuplayertitle: 'GREEHILL P2',
                interactive: true,
                title: '<img src="styles/legend/GREEHILLP2_2.png" /> GREEHILL P2'
            });
var format_GREEHILLP3_3 = new ol.format.GeoJSON();
var features_GREEHILLP3_3 = format_GREEHILLP3_3.readFeatures(json_GREEHILLP3_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GREEHILLP3_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GREEHILLP3_3.addFeatures(features_GREEHILLP3_3);
var lyr_GREEHILLP3_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GREEHILLP3_3, 
                style: style_GREEHILLP3_3,
                popuplayertitle: 'GREEHILL P3',
                interactive: true,
                title: '<img src="styles/legend/GREEHILLP3_3.png" /> GREEHILL P3'
            });
var format_GREEHILLP4_4 = new ol.format.GeoJSON();
var features_GREEHILLP4_4 = format_GREEHILLP4_4.readFeatures(json_GREEHILLP4_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GREEHILLP4_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GREEHILLP4_4.addFeatures(features_GREEHILLP4_4);
var lyr_GREEHILLP4_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GREEHILLP4_4, 
                style: style_GREEHILLP4_4,
                popuplayertitle: 'GREEHILL P4',
                interactive: true,
                title: '<img src="styles/legend/GREEHILLP4_4.png" /> GREEHILL P4'
            });
var format_GREEHILLP7_5 = new ol.format.GeoJSON();
var features_GREEHILLP7_5 = format_GREEHILLP7_5.readFeatures(json_GREEHILLP7_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GREEHILLP7_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GREEHILLP7_5.addFeatures(features_GREEHILLP7_5);
var lyr_GREEHILLP7_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GREEHILLP7_5, 
                style: style_GREEHILLP7_5,
                popuplayertitle: 'GREEHILL P7',
                interactive: true,
                title: '<img src="styles/legend/GREEHILLP7_5.png" /> GREEHILL P7'
            });
var format_GREEHILLP8_6 = new ol.format.GeoJSON();
var features_GREEHILLP8_6 = format_GREEHILLP8_6.readFeatures(json_GREEHILLP8_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GREEHILLP8_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GREEHILLP8_6.addFeatures(features_GREEHILLP8_6);
var lyr_GREEHILLP8_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GREEHILLP8_6, 
                style: style_GREEHILLP8_6,
                popuplayertitle: 'GREEHILL P8',
                interactive: true,
                title: '<img src="styles/legend/GREEHILLP8_6.png" /> GREEHILL P8'
            });
var format_GREEHILLP9_7 = new ol.format.GeoJSON();
var features_GREEHILLP9_7 = format_GREEHILLP9_7.readFeatures(json_GREEHILLP9_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GREEHILLP9_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GREEHILLP9_7.addFeatures(features_GREEHILLP9_7);
var lyr_GREEHILLP9_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GREEHILLP9_7, 
                style: style_GREEHILLP9_7,
                popuplayertitle: 'GREEHILL P9',
                interactive: true,
                title: '<img src="styles/legend/GREEHILLP9_7.png" /> GREEHILL P9'
            });
var format_GREEHILLP10_8 = new ol.format.GeoJSON();
var features_GREEHILLP10_8 = format_GREEHILLP10_8.readFeatures(json_GREEHILLP10_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GREEHILLP10_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GREEHILLP10_8.addFeatures(features_GREEHILLP10_8);
var lyr_GREEHILLP10_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GREEHILLP10_8, 
                style: style_GREEHILLP10_8,
                popuplayertitle: 'GREEHILL P10',
                interactive: true,
                title: '<img src="styles/legend/GREEHILLP10_8.png" /> GREEHILL P10'
            });
var format_GREEHILLP11_9 = new ol.format.GeoJSON();
var features_GREEHILLP11_9 = format_GREEHILLP11_9.readFeatures(json_GREEHILLP11_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GREEHILLP11_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GREEHILLP11_9.addFeatures(features_GREEHILLP11_9);
var lyr_GREEHILLP11_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GREEHILLP11_9, 
                style: style_GREEHILLP11_9,
                popuplayertitle: 'GREEHILL P11',
                interactive: true,
                title: '<img src="styles/legend/GREEHILLP11_9.png" /> GREEHILL P11'
            });
var format_GREEHILLP18_10 = new ol.format.GeoJSON();
var features_GREEHILLP18_10 = format_GREEHILLP18_10.readFeatures(json_GREEHILLP18_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GREEHILLP18_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GREEHILLP18_10.addFeatures(features_GREEHILLP18_10);
var lyr_GREEHILLP18_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GREEHILLP18_10, 
                style: style_GREEHILLP18_10,
                popuplayertitle: 'GREEHILL P18',
                interactive: true,
                title: '<img src="styles/legend/GREEHILLP18_10.png" /> GREEHILL P18'
            });

lyr_OSMStandard_0.setVisible(true);lyr_GREEHILLBLANK_1.setVisible(true);lyr_GREEHILLP2_2.setVisible(true);lyr_GREEHILLP3_3.setVisible(true);lyr_GREEHILLP4_4.setVisible(true);lyr_GREEHILLP7_5.setVisible(true);lyr_GREEHILLP8_6.setVisible(true);lyr_GREEHILLP9_7.setVisible(true);lyr_GREEHILLP10_8.setVisible(true);lyr_GREEHILLP11_9.setVisible(true);lyr_GREEHILLP18_10.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_GREEHILLBLANK_1,lyr_GREEHILLP2_2,lyr_GREEHILLP3_3,lyr_GREEHILLP4_4,lyr_GREEHILLP7_5,lyr_GREEHILLP8_6,lyr_GREEHILLP9_7,lyr_GREEHILLP10_8,lyr_GREEHILLP11_9,lyr_GREEHILLP18_10];
lyr_GREEHILLBLANK_1.set('fieldAliases', {'ID': 'ID', 'ID ASAL': 'ID ASAL', 'FAMILY': 'FAMILY', 'NAMA SAINTIFIK': 'NAMA SAINTIFIK', 'NAMA_COMMON': 'NAMA_COMMON', 'KATEGORI': 'KATEGORI', 'JENIS': 'JENIS', 'DBH': 'DBH', 'TINGGI': 'TINGGI', 'LEBAR_SILARA': 'LEBAR_SILARA', 'KOD_ZON': 'KOD_ZON', 'KOD_PRESINT': 'KOD_PRESINT', 'ZON_SELENGGARA': 'ZON_SELENGGARA', 'Longitude (X)': 'Longitude (X)', 'Latitude (Y)': 'Latitude (Y)', 'Wood density (g/cm^3)': 'Wood density (g/cm^3)', 'Tahun di Tanam': 'Tahun di Tanam', 'Catatan (Pokok Mati / Tumbang)': 'Catatan (Pokok Mati / Tumbang)', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', 'field_26': 'field_26', 'field_27': 'field_27', 'field_28': 'field_28', });
lyr_GREEHILLP2_2.set('fieldAliases', {'ID': 'ID', 'ID ASAL': 'ID ASAL', 'FAMILY': 'FAMILY', 'NAMA SAINTIFIK': 'NAMA SAINTIFIK', 'NAMA_COMMON': 'NAMA_COMMON', 'KATEGORI': 'KATEGORI', 'JENIS': 'JENIS', 'DBH': 'DBH', 'TINGGI': 'TINGGI', 'LEBAR_SILARA': 'LEBAR_SILARA', 'KOD_ZON': 'KOD_ZON', 'KOD_PRESINT': 'KOD_PRESINT', 'ZON_SELENGGARA': 'ZON_SELENGGARA', 'Longitude (X)': 'Longitude (X)', 'Latitude (Y)': 'Latitude (Y)', 'Wood density (g/cm^3)': 'Wood density (g/cm^3)', 'Tahun di Tanam': 'Tahun di Tanam', 'Catatan (Pokok Mati / Tumbang)': 'Catatan (Pokok Mati / Tumbang)', });
lyr_GREEHILLP3_3.set('fieldAliases', {'ID': 'ID', 'ID ASAL': 'ID ASAL', 'FAMILY': 'FAMILY', 'NAMA SAINTIFIK': 'NAMA SAINTIFIK', 'NAMA_COMMON': 'NAMA_COMMON', 'KATEGORI': 'KATEGORI', 'JENIS': 'JENIS', 'DBH': 'DBH', 'TINGGI': 'TINGGI', 'LEBAR_SILARA': 'LEBAR_SILARA', 'KOD_ZON': 'KOD_ZON', 'KOD_PRESINT': 'KOD_PRESINT', 'ZON_SELENGGARA': 'ZON_SELENGGARA', 'Longitude (X)': 'Longitude (X)', 'Latitude (Y)': 'Latitude (Y)', 'Wood density (g/cm^3)': 'Wood density (g/cm^3)', 'Tahun di Tanam': 'Tahun di Tanam', 'Catatan (Pokok Mati / Tumbang)': 'Catatan (Pokok Mati / Tumbang)', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', 'field_26': 'field_26', 'field_27': 'field_27', 'field_28': 'field_28', });
lyr_GREEHILLP4_4.set('fieldAliases', {'ID': 'ID', 'ID ASAL': 'ID ASAL', 'FAMILY': 'FAMILY', 'NAMA SAINTIFIK': 'NAMA SAINTIFIK', 'NAMA_COMMON': 'NAMA_COMMON', 'KATEGORI': 'KATEGORI', 'JENIS': 'JENIS', 'DBH': 'DBH', 'TINGGI': 'TINGGI', 'LEBAR_SILARA': 'LEBAR_SILARA', 'KOD_ZON': 'KOD_ZON', 'KOD_PRESINT': 'KOD_PRESINT', 'ZON_SELENGGARA': 'ZON_SELENGGARA', 'Longitude (X)': 'Longitude (X)', 'Latitude (Y)': 'Latitude (Y)', 'Wood density (g/cm^3)': 'Wood density (g/cm^3)', 'Tahun di Tanam': 'Tahun di Tanam', 'Catatan (Pokok Mati / Tumbang)': 'Catatan (Pokok Mati / Tumbang)', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', 'field_26': 'field_26', 'field_27': 'field_27', 'field_28': 'field_28', });
lyr_GREEHILLP7_5.set('fieldAliases', {'ID': 'ID', 'ID ASAL': 'ID ASAL', 'FAMILY': 'FAMILY', 'NAMA SAINTIFIK': 'NAMA SAINTIFIK', 'NAMA_COMMON': 'NAMA_COMMON', 'KATEGORI': 'KATEGORI', 'JENIS': 'JENIS', 'DBH': 'DBH', 'TINGGI': 'TINGGI', 'LEBAR_SILARA': 'LEBAR_SILARA', 'KOD_ZON': 'KOD_ZON', 'KOD_PRESINT': 'KOD_PRESINT', 'ZON_SELENGGARA': 'ZON_SELENGGARA', 'Longitude (X)': 'Longitude (X)', 'Latitude (Y)': 'Latitude (Y)', 'Wood density (g/cm^3)': 'Wood density (g/cm^3)', 'Tahun di Tanam': 'Tahun di Tanam', 'Catatan (Pokok Mati / Tumbang)': 'Catatan (Pokok Mati / Tumbang)', });
lyr_GREEHILLP8_6.set('fieldAliases', {'ID': 'ID', 'ID ASAL': 'ID ASAL', 'FAMILY': 'FAMILY', 'NAMA SAINTIFIK': 'NAMA SAINTIFIK', 'NAMA_COMMON': 'NAMA_COMMON', 'KATEGORI': 'KATEGORI', 'JENIS': 'JENIS', 'DBH': 'DBH', 'TINGGI': 'TINGGI', 'LEBAR_SILARA': 'LEBAR_SILARA', 'KOD_ZON': 'KOD_ZON', 'KOD_PRESINT': 'KOD_PRESINT', 'ZON_SELENGGARA': 'ZON_SELENGGARA', 'Longitude (X)': 'Longitude (X)', 'Latitude (Y)': 'Latitude (Y)', 'Wood density (g/cm^3)': 'Wood density (g/cm^3)', 'Tahun di Tanam': 'Tahun di Tanam', 'Catatan (Pokok Mati / Tumbang)': 'Catatan (Pokok Mati / Tumbang)', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', 'field_26': 'field_26', 'field_27': 'field_27', 'field_28': 'field_28', });
lyr_GREEHILLP9_7.set('fieldAliases', {'ID': 'ID', 'ID ASAL': 'ID ASAL', 'FAMILY': 'FAMILY', 'NAMA SAINTIFIK': 'NAMA SAINTIFIK', 'NAMA_COMMON': 'NAMA_COMMON', 'KATEGORI': 'KATEGORI', 'JENIS': 'JENIS', 'DBH': 'DBH', 'TINGGI': 'TINGGI', 'LEBAR_SILARA': 'LEBAR_SILARA', 'KOD_ZON': 'KOD_ZON', 'KOD_PRESINT': 'KOD_PRESINT', 'ZON_SELENGGARA': 'ZON_SELENGGARA', 'Longitude (X)': 'Longitude (X)', 'Latitude (Y)': 'Latitude (Y)', 'Wood density (g/cm^3)': 'Wood density (g/cm^3)', 'Tahun di Tanam': 'Tahun di Tanam', 'Catatan (Pokok Mati / Tumbang)': 'Catatan (Pokok Mati / Tumbang)', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', 'field_26': 'field_26', 'field_27': 'field_27', 'field_28': 'field_28', });
lyr_GREEHILLP10_8.set('fieldAliases', {'ID': 'ID', 'ID ASAL': 'ID ASAL', 'FAMILY': 'FAMILY', 'NAMA SAINTIFIK': 'NAMA SAINTIFIK', 'NAMA_COMMON': 'NAMA_COMMON', 'KATEGORI': 'KATEGORI', 'JENIS': 'JENIS', 'DBH': 'DBH', 'TINGGI': 'TINGGI', 'LEBAR_SILARA': 'LEBAR_SILARA', 'KOD_ZON': 'KOD_ZON', 'KOD_PRESINT': 'KOD_PRESINT', 'ZON_SELENGGARA': 'ZON_SELENGGARA', 'Longitude (X)': 'Longitude (X)', 'Latitude (Y)': 'Latitude (Y)', 'Wood density (g/cm^3)': 'Wood density (g/cm^3)', 'Tahun di Tanam': 'Tahun di Tanam', 'Catatan (Pokok Mati / Tumbang)': 'Catatan (Pokok Mati / Tumbang)', });
lyr_GREEHILLP11_9.set('fieldAliases', {'ID': 'ID', 'ID ASAL': 'ID ASAL', 'FAMILY': 'FAMILY', 'NAMA SAINTIFIK': 'NAMA SAINTIFIK', 'NAMA_COMMON': 'NAMA_COMMON', 'KATEGORI': 'KATEGORI', 'JENIS': 'JENIS', 'DBH': 'DBH', 'TINGGI': 'TINGGI', 'LEBAR_SILARA': 'LEBAR_SILARA', 'KOD_ZON': 'KOD_ZON', 'KOD_PRESINT': 'KOD_PRESINT', 'ZON_SELENGGARA': 'ZON_SELENGGARA', 'Longitude (X)': 'Longitude (X)', 'Latitude (Y)': 'Latitude (Y)', 'Wood density (g/cm^3)': 'Wood density (g/cm^3)', 'Tahun di Tanam': 'Tahun di Tanam', 'Catatan (Pokok Mati / Tumbang)': 'Catatan (Pokok Mati / Tumbang)', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', 'field_26': 'field_26', 'field_27': 'field_27', 'field_28': 'field_28', });
lyr_GREEHILLP18_10.set('fieldAliases', {'ID': 'ID', 'ID ASAL': 'ID ASAL', 'FAMILY': 'FAMILY', 'NAMA SAINTIFIK': 'NAMA SAINTIFIK', 'NAMA_COMMON': 'NAMA_COMMON', 'KATEGORI': 'KATEGORI', 'JENIS': 'JENIS', 'DBH': 'DBH', 'TINGGI': 'TINGGI', 'LEBAR_SILARA': 'LEBAR_SILARA', 'KOD_ZON': 'KOD_ZON', 'KOD_PRESINT': 'KOD_PRESINT', 'ZON_SELENGGARA': 'ZON_SELENGGARA', 'Longitude (X)': 'Longitude (X)', 'Latitude (Y)': 'Latitude (Y)', 'Wood density (g/cm^3)': 'Wood density (g/cm^3)', 'Tahun di Tanam': 'Tahun di Tanam', 'Catatan (Pokok Mati / Tumbang)': 'Catatan (Pokok Mati / Tumbang)', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', 'field_26': 'field_26', 'field_27': 'field_27', 'field_28': 'field_28', });
lyr_GREEHILLBLANK_1.set('fieldImages', {'ID': '', 'ID ASAL': '', 'FAMILY': '', 'NAMA SAINTIFIK': '', 'NAMA_COMMON': '', 'KATEGORI': '', 'JENIS': '', 'DBH': '', 'TINGGI': '', 'LEBAR_SILARA': '', 'KOD_ZON': '', 'KOD_PRESINT': '', 'ZON_SELENGGARA': '', 'Longitude (X)': '', 'Latitude (Y)': '', 'Wood density (g/cm^3)': '', 'Tahun di Tanam': '', 'Catatan (Pokok Mati / Tumbang)': '', 'field_19': '', 'field_20': '', 'field_21': '', 'field_22': '', 'field_23': '', 'field_24': '', 'field_25': '', 'field_26': '', 'field_27': '', 'field_28': '', });
lyr_GREEHILLP2_2.set('fieldImages', {'ID': '', 'ID ASAL': '', 'FAMILY': '', 'NAMA SAINTIFIK': '', 'NAMA_COMMON': '', 'KATEGORI': '', 'JENIS': '', 'DBH': '', 'TINGGI': '', 'LEBAR_SILARA': '', 'KOD_ZON': '', 'KOD_PRESINT': '', 'ZON_SELENGGARA': '', 'Longitude (X)': '', 'Latitude (Y)': '', 'Wood density (g/cm^3)': '', 'Tahun di Tanam': '', 'Catatan (Pokok Mati / Tumbang)': '', });
lyr_GREEHILLP3_3.set('fieldImages', {'ID': '', 'ID ASAL': '', 'FAMILY': '', 'NAMA SAINTIFIK': '', 'NAMA_COMMON': '', 'KATEGORI': '', 'JENIS': '', 'DBH': '', 'TINGGI': '', 'LEBAR_SILARA': '', 'KOD_ZON': '', 'KOD_PRESINT': '', 'ZON_SELENGGARA': '', 'Longitude (X)': '', 'Latitude (Y)': '', 'Wood density (g/cm^3)': '', 'Tahun di Tanam': '', 'Catatan (Pokok Mati / Tumbang)': '', 'field_19': '', 'field_20': '', 'field_21': '', 'field_22': '', 'field_23': '', 'field_24': '', 'field_25': '', 'field_26': '', 'field_27': '', 'field_28': '', });
lyr_GREEHILLP4_4.set('fieldImages', {'ID': '', 'ID ASAL': '', 'FAMILY': '', 'NAMA SAINTIFIK': '', 'NAMA_COMMON': '', 'KATEGORI': '', 'JENIS': '', 'DBH': '', 'TINGGI': '', 'LEBAR_SILARA': '', 'KOD_ZON': '', 'KOD_PRESINT': '', 'ZON_SELENGGARA': '', 'Longitude (X)': '', 'Latitude (Y)': '', 'Wood density (g/cm^3)': '', 'Tahun di Tanam': '', 'Catatan (Pokok Mati / Tumbang)': '', 'field_19': '', 'field_20': '', 'field_21': '', 'field_22': '', 'field_23': '', 'field_24': '', 'field_25': '', 'field_26': '', 'field_27': '', 'field_28': '', });
lyr_GREEHILLP7_5.set('fieldImages', {'ID': '', 'ID ASAL': '', 'FAMILY': '', 'NAMA SAINTIFIK': '', 'NAMA_COMMON': '', 'KATEGORI': '', 'JENIS': '', 'DBH': '', 'TINGGI': '', 'LEBAR_SILARA': '', 'KOD_ZON': '', 'KOD_PRESINT': '', 'ZON_SELENGGARA': '', 'Longitude (X)': '', 'Latitude (Y)': '', 'Wood density (g/cm^3)': '', 'Tahun di Tanam': '', 'Catatan (Pokok Mati / Tumbang)': '', });
lyr_GREEHILLP8_6.set('fieldImages', {'ID': '', 'ID ASAL': '', 'FAMILY': '', 'NAMA SAINTIFIK': '', 'NAMA_COMMON': '', 'KATEGORI': '', 'JENIS': '', 'DBH': '', 'TINGGI': '', 'LEBAR_SILARA': '', 'KOD_ZON': '', 'KOD_PRESINT': '', 'ZON_SELENGGARA': '', 'Longitude (X)': '', 'Latitude (Y)': '', 'Wood density (g/cm^3)': '', 'Tahun di Tanam': '', 'Catatan (Pokok Mati / Tumbang)': '', 'field_19': '', 'field_20': '', 'field_21': '', 'field_22': '', 'field_23': '', 'field_24': '', 'field_25': '', 'field_26': '', 'field_27': '', 'field_28': '', });
lyr_GREEHILLP9_7.set('fieldImages', {'ID': '', 'ID ASAL': '', 'FAMILY': '', 'NAMA SAINTIFIK': '', 'NAMA_COMMON': '', 'KATEGORI': '', 'JENIS': '', 'DBH': '', 'TINGGI': '', 'LEBAR_SILARA': '', 'KOD_ZON': '', 'KOD_PRESINT': '', 'ZON_SELENGGARA': '', 'Longitude (X)': '', 'Latitude (Y)': '', 'Wood density (g/cm^3)': '', 'Tahun di Tanam': '', 'Catatan (Pokok Mati / Tumbang)': '', 'field_19': '', 'field_20': '', 'field_21': '', 'field_22': '', 'field_23': '', 'field_24': '', 'field_25': '', 'field_26': '', 'field_27': '', 'field_28': '', });
lyr_GREEHILLP10_8.set('fieldImages', {'ID': '', 'ID ASAL': '', 'FAMILY': '', 'NAMA SAINTIFIK': '', 'NAMA_COMMON': '', 'KATEGORI': '', 'JENIS': '', 'DBH': '', 'TINGGI': '', 'LEBAR_SILARA': '', 'KOD_ZON': '', 'KOD_PRESINT': '', 'ZON_SELENGGARA': '', 'Longitude (X)': '', 'Latitude (Y)': '', 'Wood density (g/cm^3)': '', 'Tahun di Tanam': '', 'Catatan (Pokok Mati / Tumbang)': '', });
lyr_GREEHILLP11_9.set('fieldImages', {'ID': '', 'ID ASAL': '', 'FAMILY': '', 'NAMA SAINTIFIK': '', 'NAMA_COMMON': '', 'KATEGORI': '', 'JENIS': '', 'DBH': '', 'TINGGI': '', 'LEBAR_SILARA': '', 'KOD_ZON': '', 'KOD_PRESINT': '', 'ZON_SELENGGARA': '', 'Longitude (X)': '', 'Latitude (Y)': '', 'Wood density (g/cm^3)': '', 'Tahun di Tanam': '', 'Catatan (Pokok Mati / Tumbang)': '', 'field_19': '', 'field_20': '', 'field_21': '', 'field_22': '', 'field_23': '', 'field_24': '', 'field_25': '', 'field_26': '', 'field_27': '', 'field_28': '', });
lyr_GREEHILLP18_10.set('fieldImages', {'ID': '', 'ID ASAL': '', 'FAMILY': '', 'NAMA SAINTIFIK': '', 'NAMA_COMMON': '', 'KATEGORI': '', 'JENIS': '', 'DBH': '', 'TINGGI': '', 'LEBAR_SILARA': '', 'KOD_ZON': '', 'KOD_PRESINT': '', 'ZON_SELENGGARA': '', 'Longitude (X)': '', 'Latitude (Y)': '', 'Wood density (g/cm^3)': '', 'Tahun di Tanam': '', 'Catatan (Pokok Mati / Tumbang)': '', 'field_19': '', 'field_20': '', 'field_21': '', 'field_22': '', 'field_23': '', 'field_24': '', 'field_25': '', 'field_26': '', 'field_27': '', 'field_28': '', });
lyr_GREEHILLBLANK_1.set('fieldLabels', {'ID': 'no label', 'ID ASAL': 'no label', 'FAMILY': 'no label', 'NAMA SAINTIFIK': 'no label', 'NAMA_COMMON': 'no label', 'KATEGORI': 'no label', 'JENIS': 'no label', 'DBH': 'no label', 'TINGGI': 'no label', 'LEBAR_SILARA': 'no label', 'KOD_ZON': 'no label', 'KOD_PRESINT': 'no label', 'ZON_SELENGGARA': 'no label', 'Longitude (X)': 'no label', 'Latitude (Y)': 'no label', 'Wood density (g/cm^3)': 'no label', 'Tahun di Tanam': 'no label', 'Catatan (Pokok Mati / Tumbang)': 'no label', 'field_19': 'no label', 'field_20': 'no label', 'field_21': 'no label', 'field_22': 'no label', 'field_23': 'no label', 'field_24': 'no label', 'field_25': 'no label', 'field_26': 'no label', 'field_27': 'no label', 'field_28': 'no label', });
lyr_GREEHILLP2_2.set('fieldLabels', {'ID': 'no label', 'ID ASAL': 'no label', 'FAMILY': 'no label', 'NAMA SAINTIFIK': 'no label', 'NAMA_COMMON': 'no label', 'KATEGORI': 'no label', 'JENIS': 'no label', 'DBH': 'no label', 'TINGGI': 'no label', 'LEBAR_SILARA': 'no label', 'KOD_ZON': 'no label', 'KOD_PRESINT': 'no label', 'ZON_SELENGGARA': 'no label', 'Longitude (X)': 'no label', 'Latitude (Y)': 'no label', 'Wood density (g/cm^3)': 'no label', 'Tahun di Tanam': 'no label', 'Catatan (Pokok Mati / Tumbang)': 'no label', });
lyr_GREEHILLP3_3.set('fieldLabels', {'ID': 'no label', 'ID ASAL': 'no label', 'FAMILY': 'no label', 'NAMA SAINTIFIK': 'no label', 'NAMA_COMMON': 'no label', 'KATEGORI': 'no label', 'JENIS': 'no label', 'DBH': 'no label', 'TINGGI': 'no label', 'LEBAR_SILARA': 'no label', 'KOD_ZON': 'no label', 'KOD_PRESINT': 'no label', 'ZON_SELENGGARA': 'no label', 'Longitude (X)': 'no label', 'Latitude (Y)': 'no label', 'Wood density (g/cm^3)': 'no label', 'Tahun di Tanam': 'no label', 'Catatan (Pokok Mati / Tumbang)': 'no label', 'field_19': 'no label', 'field_20': 'no label', 'field_21': 'no label', 'field_22': 'no label', 'field_23': 'no label', 'field_24': 'no label', 'field_25': 'no label', 'field_26': 'no label', 'field_27': 'no label', 'field_28': 'no label', });
lyr_GREEHILLP4_4.set('fieldLabels', {'ID': 'no label', 'ID ASAL': 'no label', 'FAMILY': 'no label', 'NAMA SAINTIFIK': 'no label', 'NAMA_COMMON': 'no label', 'KATEGORI': 'no label', 'JENIS': 'no label', 'DBH': 'no label', 'TINGGI': 'no label', 'LEBAR_SILARA': 'no label', 'KOD_ZON': 'no label', 'KOD_PRESINT': 'no label', 'ZON_SELENGGARA': 'no label', 'Longitude (X)': 'no label', 'Latitude (Y)': 'no label', 'Wood density (g/cm^3)': 'no label', 'Tahun di Tanam': 'no label', 'Catatan (Pokok Mati / Tumbang)': 'no label', 'field_19': 'no label', 'field_20': 'no label', 'field_21': 'no label', 'field_22': 'no label', 'field_23': 'no label', 'field_24': 'no label', 'field_25': 'no label', 'field_26': 'no label', 'field_27': 'no label', 'field_28': 'no label', });
lyr_GREEHILLP7_5.set('fieldLabels', {'ID': 'no label', 'ID ASAL': 'no label', 'FAMILY': 'no label', 'NAMA SAINTIFIK': 'no label', 'NAMA_COMMON': 'no label', 'KATEGORI': 'no label', 'JENIS': 'no label', 'DBH': 'no label', 'TINGGI': 'no label', 'LEBAR_SILARA': 'no label', 'KOD_ZON': 'no label', 'KOD_PRESINT': 'no label', 'ZON_SELENGGARA': 'no label', 'Longitude (X)': 'no label', 'Latitude (Y)': 'no label', 'Wood density (g/cm^3)': 'no label', 'Tahun di Tanam': 'no label', 'Catatan (Pokok Mati / Tumbang)': 'no label', });
lyr_GREEHILLP8_6.set('fieldLabels', {'ID': 'no label', 'ID ASAL': 'no label', 'FAMILY': 'no label', 'NAMA SAINTIFIK': 'no label', 'NAMA_COMMON': 'no label', 'KATEGORI': 'no label', 'JENIS': 'no label', 'DBH': 'no label', 'TINGGI': 'no label', 'LEBAR_SILARA': 'no label', 'KOD_ZON': 'no label', 'KOD_PRESINT': 'no label', 'ZON_SELENGGARA': 'no label', 'Longitude (X)': 'no label', 'Latitude (Y)': 'no label', 'Wood density (g/cm^3)': 'no label', 'Tahun di Tanam': 'no label', 'Catatan (Pokok Mati / Tumbang)': 'no label', 'field_19': 'no label', 'field_20': 'no label', 'field_21': 'no label', 'field_22': 'no label', 'field_23': 'no label', 'field_24': 'no label', 'field_25': 'no label', 'field_26': 'no label', 'field_27': 'no label', 'field_28': 'no label', });
lyr_GREEHILLP9_7.set('fieldLabels', {'ID': 'no label', 'ID ASAL': 'no label', 'FAMILY': 'no label', 'NAMA SAINTIFIK': 'no label', 'NAMA_COMMON': 'no label', 'KATEGORI': 'no label', 'JENIS': 'no label', 'DBH': 'no label', 'TINGGI': 'no label', 'LEBAR_SILARA': 'no label', 'KOD_ZON': 'no label', 'KOD_PRESINT': 'no label', 'ZON_SELENGGARA': 'no label', 'Longitude (X)': 'no label', 'Latitude (Y)': 'no label', 'Wood density (g/cm^3)': 'no label', 'Tahun di Tanam': 'no label', 'Catatan (Pokok Mati / Tumbang)': 'no label', 'field_19': 'no label', 'field_20': 'no label', 'field_21': 'no label', 'field_22': 'no label', 'field_23': 'no label', 'field_24': 'no label', 'field_25': 'no label', 'field_26': 'no label', 'field_27': 'no label', 'field_28': 'no label', });
lyr_GREEHILLP10_8.set('fieldLabels', {'ID': 'no label', 'ID ASAL': 'no label', 'FAMILY': 'no label', 'NAMA SAINTIFIK': 'no label', 'NAMA_COMMON': 'no label', 'KATEGORI': 'no label', 'JENIS': 'no label', 'DBH': 'no label', 'TINGGI': 'no label', 'LEBAR_SILARA': 'no label', 'KOD_ZON': 'no label', 'KOD_PRESINT': 'no label', 'ZON_SELENGGARA': 'no label', 'Longitude (X)': 'no label', 'Latitude (Y)': 'no label', 'Wood density (g/cm^3)': 'no label', 'Tahun di Tanam': 'no label', 'Catatan (Pokok Mati / Tumbang)': 'no label', });
lyr_GREEHILLP11_9.set('fieldLabels', {'ID': 'no label', 'ID ASAL': 'no label', 'FAMILY': 'no label', 'NAMA SAINTIFIK': 'no label', 'NAMA_COMMON': 'no label', 'KATEGORI': 'no label', 'JENIS': 'no label', 'DBH': 'no label', 'TINGGI': 'no label', 'LEBAR_SILARA': 'no label', 'KOD_ZON': 'no label', 'KOD_PRESINT': 'no label', 'ZON_SELENGGARA': 'no label', 'Longitude (X)': 'no label', 'Latitude (Y)': 'no label', 'Wood density (g/cm^3)': 'no label', 'Tahun di Tanam': 'no label', 'Catatan (Pokok Mati / Tumbang)': 'no label', 'field_19': 'no label', 'field_20': 'no label', 'field_21': 'no label', 'field_22': 'no label', 'field_23': 'no label', 'field_24': 'no label', 'field_25': 'no label', 'field_26': 'no label', 'field_27': 'no label', 'field_28': 'no label', });
lyr_GREEHILLP18_10.set('fieldLabels', {'ID': 'no label', 'ID ASAL': 'no label', 'FAMILY': 'no label', 'NAMA SAINTIFIK': 'no label', 'NAMA_COMMON': 'no label', 'KATEGORI': 'no label', 'JENIS': 'no label', 'DBH': 'no label', 'TINGGI': 'no label', 'LEBAR_SILARA': 'no label', 'KOD_ZON': 'no label', 'KOD_PRESINT': 'inline label - visible with data', 'ZON_SELENGGARA': 'no label', 'Longitude (X)': 'no label', 'Latitude (Y)': 'no label', 'Wood density (g/cm^3)': 'no label', 'Tahun di Tanam': 'no label', 'Catatan (Pokok Mati / Tumbang)': 'no label', 'field_19': 'no label', 'field_20': 'no label', 'field_21': 'no label', 'field_22': 'no label', 'field_23': 'no label', 'field_24': 'no label', 'field_25': 'no label', 'field_26': 'inline label - visible with data', 'field_27': 'inline label - visible with data', 'field_28': 'no label', });
lyr_GREEHILLP18_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});