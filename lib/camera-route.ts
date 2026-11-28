import * as THREE from 'three';

/** Gallery journeys pass through the open atrium, avoiding the partition walls. */
export function createCameraRoute(start: THREE.Vector3, end: THREE.Vector3) {
  const points = [start.clone()];
  const leavingGallery = start.z < -.8 && Math.abs(start.x) > 4;
  const enteringGallery = end.z < -.8 && Math.abs(end.x) > 4;
  const leavingCentral = start.z < -5 && Math.abs(start.x) < 3;
  const enteringCentral = end.z < -5 && Math.abs(end.x) < 3;
  // The rear exhibit is reached via the aisle beside the circular workbench.
  // Stop short of the front columns and keep low cameras outside the table footprint.
  if (leavingCentral && !enteringCentral) {
    points.push(new THREE.Vector3(2.7, start.y, -5.2));
    points.push(new THREE.Vector3(2.7, start.y, -3.2));
    points.push(new THREE.Vector3(2.7, Math.max(start.y, end.y), -.8));
    points.push(new THREE.Vector3(2.7, Math.max(start.y, end.y), 1.3));
  }
  if (leavingGallery) points.push(new THREE.Vector3(start.x, Math.min(start.y, 2.6), 1.1));
  if (enteringGallery) points.push(new THREE.Vector3(end.x, end.y, 1.1));
  if (enteringCentral && !leavingCentral) {
    points.push(new THREE.Vector3(2.7, Math.max(start.y, end.y), 1.3));
    points.push(new THREE.Vector3(2.7, Math.max(start.y, end.y), -.8));
    points.push(new THREE.Vector3(2.7, end.y, -3.2));
    points.push(new THREE.Vector3(2.7, end.y, -5.2));
  }
  points.push(end.clone());
  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
  curve.arcLengthDivisions = 120;
  curve.updateArcLengths();
  return curve;
}

