const { queryRunner } = require('../helpers/queryRunner');

exports.createAsset = async ({
  assetId,
  serialNumber,
  isCommon,
  ownerName,
  hostname,
  model,
  category,
  section,
  department,
  pNumber,
  assignedDate,
  building,
  vendor,
  poNumber,
  poDate,
  dcNumber,
  dcDate
}) => {
  if (!serialNumber || !assetId || !ownerName || !department || !pNumber || !category || !building) {
    return {
      error: "Missing required fields: serialNumber, assetId, ownerName, department, pNumber, category, building",
    };
  }

  const existingAsset = await queryRunner(
    'SELECT id FROM assets WHERE serial_number = ?',
    [serialNumber]
  );
  if (existingAsset[0].length > 0) {
    return { error: "Asset with this serial number already exists" };
  }

  const computerName = hostname || `DHK-${ownerName}`;

  const insertQuery = `
    INSERT INTO assets (
      serial_number, asset_number, owner_name, department, p_number,
      computer_name, hardware_type, model_number, po_order_number,
      building, delivery_date, delivery_number, replacement_due_date,
      is_common, section, vendor, po_date, dc_date
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const params = [
    serialNumber,
    assetId,
    ownerName,
    department,
    pNumber,
    computerName,
    category,
    model || null,
    poNumber || null,
    building,
    assignedDate || null,
    dcNumber || null,
    null,
    isCommon || 0,
    section || null,
    vendor || null,
    poDate || null,
    dcDate || null
  ];

  const result = await queryRunner(insertQuery, params);
  const insertedId = result[0].insertId;

  const [asset] = await queryRunner('SELECT * FROM assets WHERE id = ?', [insertedId]);

  return { asset: asset[0], message: "Asset created successfully" };
};

