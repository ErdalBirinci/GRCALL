import { NetworkTopology } from '../types';

export const generateNetwork = (): NetworkTopology => {
  return {
    nodes: [
      { id: 'n1', label: 'VPN Gateway', type: 'edge', businessValue: 10, status: 'healthy', x: 150, y: 150 },
      { id: 'n2', label: 'Public API', type: 'edge', businessValue: 10, status: 'healthy', x: 150, y: 300 },
      { id: 'n3', label: 'Partner Ext', type: 'edge', businessValue: 10, status: 'healthy', x: 150, y: 450 },
      
      { id: 'n4', label: 'Load Balancer', type: 'standard', businessValue: 20, status: 'healthy', x: 300, y: 300 },
      
      { id: 'n5', label: 'Web Tier 1', type: 'standard', businessValue: 30, status: 'healthy', x: 450, y: 150 },
      { id: 'n6', label: 'Web Tier 2', type: 'standard', businessValue: 30, status: 'healthy', x: 450, y: 450 },
      
      { id: 'n7', label: 'App Server A', type: 'standard', businessValue: 50, status: 'healthy', x: 600, y: 225 },
      { id: 'n8', label: 'App Server B', type: 'standard', businessValue: 50, status: 'healthy', x: 600, y: 375 },
      
      { id: 'n9', label: 'Core Database', type: 'critical', businessValue: 100, status: 'healthy', x: 750, y: 300 },
      { id: 'n10', label: 'Cold Backup', type: 'critical', businessValue: 80, status: 'healthy', x: 750, y: 150 },
      { id: 'n11', label: 'Auth Svc', type: 'critical', businessValue: 90, status: 'healthy', x: 750, y: 450 },
    ],
    edges: [
      { source: 'n1', target: 'n4', status: 'active' },
      { source: 'n2', target: 'n4', status: 'active' },
      { source: 'n3', target: 'n4', status: 'active' },
      
      { source: 'n4', target: 'n5', status: 'active' },
      { source: 'n4', target: 'n6', status: 'active' },
      
      { source: 'n5', target: 'n7', status: 'active' },
      { source: 'n6', target: 'n8', status: 'active' },
      
      { source: 'n7', target: 'n9', status: 'active' },
      { source: 'n8', target: 'n9', status: 'active' },
      
      { source: 'n7', target: 'n10', status: 'active' },
      { source: 'n8', target: 'n11', status: 'active' },
      
      { source: 'n5', target: 'n6', status: 'active' },
      { source: 'n7', target: 'n8', status: 'active' },
      { source: 'n9', target: 'n10', status: 'active' },
      { source: 'n9', target: 'n11', status: 'active' },
    ]
  };
};

export const initialNetwork: NetworkTopology = generateNetwork();
