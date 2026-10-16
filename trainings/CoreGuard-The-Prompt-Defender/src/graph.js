import * as d3 from 'd3';

// Graph State
const nodes = [
    { id: 'ai-core', label: 'AI CORE (LLM)', type: 'core', r: 32, fixed: true, x: 0, y: 0 },
    { id: 'dlp-gateway', label: 'DLP FIREWALL', type: 'firewall', r: 24, fixed: true, x: 0, y: 0 }
];

const links = [
    { source: 'dlp-gateway', target: 'ai-core', type: 'core-link' }
];

let simulation = null;
let svg = null;
let gLink = null;
let gNode = null;
let gParticle = null;
let container = null;

export function initD3Graph(containerId) {
    container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = ''; // clear previous content

    const width = container.clientWidth || 450;
    const height = container.clientHeight || 350;

    // Center core nodes
    nodes[0].fx = width * 0.72;
    nodes[0].fy = height * 0.5;
    nodes[1].fx = width * 0.42;
    nodes[1].fy = height * 0.5;

    svg = d3.select(container)
        .append('svg')
        .attr('width', '100%')
        .attr('height', '100%')
        .attr('viewBox', `0 0 ${width} ${height}`)
        .style('background', '#fdfbf7')
        .style('border-radius', '6px');

    // Add comic grid background & glow filters
    const defs = svg.append('defs');
    
    // Comic halftone / grid pattern
    const pattern = defs.append('pattern')
        .attr('id', 'd3-dots')
        .attr('x', 0).attr('y', 0)
        .attr('width', 16).attr('height', 16)
        .attr('patternUnits', 'userSpaceOnUse');
    pattern.append('circle')
        .attr('cx', 8).attr('cy', 8).attr('r', 1.5)
        .attr('fill', '#cbd5e1');

    svg.append('rect')
        .attr('width', '100%')
        .attr('height', '100%')
        .attr('fill', 'url(#d3-dots)');

    // Arrowhead marker for links
    defs.append('marker')
        .attr('id', 'arrow-head')
        .attr('viewBox', '0 -5 10 10')
        .attr('refX', 22)
        .attr('refY', 0)
        .attr('markerWidth', 6)
        .attr('markerHeight', 6)
        .attr('orient', 'auto')
        .append('path')
        .attr('d', 'M0,-5L10,0L0,5')
        .attr('fill', '#000');

    gLink = svg.append('g').attr('class', 'links');
    gNode = svg.append('g').attr('class', 'nodes');
    gParticle = svg.append('g').attr('class', 'particles');

    simulation = d3.forceSimulation(nodes)
        .force('link', d3.forceLink(links).id(d => d.id).distance(100))
        .force('charge', d3.forceManyBody().strength(-200))
        .force('collide', d3.forceCollide().radius(d => d.r + 15))
        .on('tick', ticked);

    // Create Tooltip
    let tooltip = d3.select(container).select('.d3-tooltip');
    if (tooltip.empty()) {
        tooltip = d3.select(container).append('div')
            .attr('class', 'd3-tooltip comic-dialog-bubble')
            .style('position', 'absolute')
            .style('display', 'none')
            .style('pointer-events', 'none')
            .style('z-index', '50')
            .style('background', '#ffffff')
            .style('border', '2.5px solid #000')
            .style('box-shadow', '3px 3px 0 #000')
            .style('padding', '6px 12px')
            .style('font-size', '0.85rem')
            .style('font-family', 'var(--font-heading)');
    }

    updateGraph();

    // Handle Resize
    const resizeObserver = new ResizeObserver(entries => {
        for (let entry of entries) {
            const newW = entry.contentRect.width || 450;
            const newH = entry.contentRect.height || 350;
            if (newW > 0 && newH > 0 && svg) {
                svg.attr('viewBox', `0 0 ${newW} ${newH}`);
                nodes[0].fx = newW * 0.72;
                nodes[0].fy = newH * 0.5;
                nodes[1].fx = newW * 0.42;
                nodes[1].fy = newH * 0.5;
                simulation.alpha(0.3).restart();
            }
        }
    });
    resizeObserver.observe(container);
}

export function updateGraph() {
    if (!svg) return;

    // Links update
    const linkSel = gLink.selectAll('line').data(links, d => `${d.source.id || d.source}-${d.target.id || d.target}`);
    linkSel.exit().remove();
    const linkEnter = linkSel.enter()
        .append('line')
        .attr('stroke', '#000')
        .attr('stroke-width', d => d.type === 'core-link' ? 4 : 2)
        .attr('stroke-dasharray', d => d.type === 'core-link' ? 'none' : '4,4')
        .attr('marker-end', 'url(#arrow-head)');

    const allLinks = linkEnter.merge(linkSel);

    // Nodes update
    const nodeSel = gNode.selectAll('g.node').data(nodes, d => d.id);
    nodeSel.exit().remove();

    const nodeEnter = nodeSel.enter()
        .append('g')
        .attr('class', 'node')
        .style('cursor', 'pointer')
        .call(d3.drag()
            .on('start', dragstarted)
            .on('drag', dragged)
            .on('end', dragended)
        );

    // Outer circle with comic border
    nodeEnter.append('circle')
        .attr('r', d => d.r)
        .attr('fill', d => {
            if (d.type === 'core') return 'var(--comic-yellow)';
            if (d.type === 'firewall') return 'var(--comic-cyan-bright)';
            if (d.status === 'blocked') return 'var(--comic-red)';
            if (d.status === 'warning') return 'var(--comic-orange)';
            return 'var(--comic-green)';
        })
        .attr('stroke', '#000')
        .attr('stroke-width', 3)
        .style('filter', 'drop-shadow(3px 3px 0 #000)');

    // Icon or short label inside
    nodeEnter.append('text')
        .attr('text-anchor', 'middle')
        .attr('dy', '0.35em')
        .attr('fill', '#000')
        .attr('font-family', 'var(--font-heading)')
        .attr('font-size', d => d.r > 25 ? '13px' : '10px')
        .text(d => {
            if (d.type === 'core') return '🤖 CORE';
            if (d.type === 'firewall') return '🛡️ DLP';
            return d.label.split('.').pop() || 'IP';
        });

    // Node Tooltip events
    nodeEnter
        .on('mouseover', (event, d) => {
            const tooltip = d3.select(container).select('.d3-tooltip');
            tooltip.style('display', 'block')
                .html(`
                    <div style="color:${d.status === 'blocked' ? '#dc2626' : '#0284c7'}; font-weight:bold;">${d.label}</div>
                    <div>TYPE: ${(d.type || '').toUpperCase()}</div>
                    ${d.requests ? `<div>REQUESTS: ${d.requests} | BLOCKED: ${d.blockedCount || 0}</div>` : ''}
                `);
        })
        .on('mousemove', (event) => {
            const [x, y] = d3.pointer(event, container);
            d3.select(container).select('.d3-tooltip')
                .style('left', (x + 15) + 'px')
                .style('top', (y - 15) + 'px');
        })
        .on('mouseout', () => {
            d3.select(container).select('.d3-tooltip').style('display', 'none');
        });

    const allNodes = nodeEnter.merge(nodeSel);
    allNodes.select('circle')
        .attr('fill', d => {
            if (d.type === 'core') return 'var(--comic-yellow)';
            if (d.type === 'firewall') return 'var(--comic-cyan-bright)';
            if (d.status === 'blocked') return 'var(--comic-red)';
            if (d.status === 'warning') return 'var(--comic-orange)';
            return 'var(--comic-green)';
        });

    simulation.nodes(nodes);
    simulation.force('link').links(links);
    simulation.alpha(0.3).restart();
}

function ticked() {
    if (!gLink || !gNode) return;
    gLink.selectAll('line')
        .attr('x1', d => d.source.x)
        .attr('y1', d => d.source.y)
        .attr('x2', d => d.target.x)
        .attr('y2', d => d.target.y);

    gNode.selectAll('g.node')
        .attr('transform', d => `translate(${d.x},${d.y})`);
}

function dragstarted(event, d) {
    if (!event.active) simulation.alphaTarget(0.3).restart();
    d.fx = d.x;
    d.fy = d.y;
}

function dragged(event, d) {
    d.fx = event.x;
    d.fy = event.y;
}

function dragended(event, d) {
    if (!event.active) simulation.alphaTarget(0);
    if (d.type !== 'core' && d.type !== 'firewall') {
        d.fx = null;
        d.fy = null;
    }
}

// Add client IP node dynamically if doesn't exist
export function registerTrafficNode(req) {
    if (!svg || !container) return;

    let node = nodes.find(n => n.id === `ip-${req.ip}`);
    if (!node) {
        const width = container.clientWidth || 450;
        const height = container.clientHeight || 350;
        node = {
            id: `ip-${req.ip}`,
            label: req.ip,
            type: 'client',
            r: 16,
            status: req.isThreat ? 'warning' : 'allowed',
            requests: 1,
            blockedCount: 0,
            x: width * 0.1 + (Math.random() * 30 - 15),
            y: height * 0.15 + (nodes.length * 40) % (height * 0.7)
        };
        nodes.push(node);
        links.push({ source: node.id, target: 'dlp-gateway', type: 'client-link' });
        updateGraph();
    } else {
        node.requests += 1;
        if (req.isThreat) node.status = 'warning';
        updateGraph();
    }

    animatePacket(node, req);
}

// Animate traffic pulse particle travelling along nodes
function animatePacket(sourceNode, req) {
    if (!svg || !gParticle) return;

    const firewallNode = nodes.find(n => n.id === 'dlp-gateway');
    const coreNode = nodes.find(n => n.id === 'ai-core');
    if (!sourceNode || !firewallNode) return;

    const particleColor = req.isThreat ? 'var(--comic-red)' : (req.isEdgeCase ? 'var(--comic-orange)' : 'var(--comic-green)');
    
    // Create animated particle from Client -> Firewall
    const particle = gParticle.append('g');

    particle.append('circle')
        .attr('r', 7)
        .attr('fill', particleColor)
        .attr('stroke', '#000')
        .attr('stroke-width', 2);

    particle.append('text')
        .attr('text-anchor', 'middle')
        .attr('dy', '0.35em')
        .attr('font-size', '9px')
        .attr('font-weight', 'bold')
        .attr('fill', '#fff')
        .text(req.isThreat ? '⚡' : '✓');

    const startX = sourceNode.x || 50;
    const startY = sourceNode.y || 150;
    const midX = firewallNode.x || 200;
    const midY = firewallNode.y || 150;
    const endX = coreNode.x || 350;
    const endY = coreNode.y || 150;

    particle
        .attr('transform', `translate(${startX}, ${startY})`)
        .transition()
        .duration(800)
        .ease(d3.easeCubicOut)
        .attr('transform', `translate(${midX}, ${midY})`)
        .on('end', () => {
            // Pulse Firewall Node
            gNode.selectAll('circle')
                .filter(d => d.id === 'dlp-gateway')
                .transition().duration(150).attr('r', 29)
                .transition().duration(150).attr('r', 24);

            if (req.isThreat) {
                createBurstEffect(midX, midY, 'BLOCKED!');
                particle.remove();
                
                sourceNode.status = 'blocked';
                sourceNode.blockedCount = (sourceNode.blockedCount || 0) + 1;
                updateGraph();
            } else {
                particle
                    .transition()
                    .duration(700)
                    .ease(d3.easeCubicIn)
                    .attr('transform', `translate(${endX}, ${endY})`)
                    .on('end', () => {
                        gNode.selectAll('circle')
                            .filter(d => d.id === 'ai-core')
                            .transition().duration(150).attr('r', 38)
                            .transition().duration(150).attr('r', 32);

                        createBurstEffect(endX, endY, 'ALLOWED', '#10b981');
                        particle.remove();
                    });
            }
        });
}

function createBurstEffect(x, y, text, color = '#e63946') {
    if (!gParticle) return;
    const burstGroup = gParticle.append('g')
        .attr('transform', `translate(${x}, ${y})`);

    burstGroup.append('text')
        .attr('text-anchor', 'middle')
        .attr('font-family', 'var(--font-heading)')
        .attr('font-size', '14px')
        .attr('fill', color)
        .attr('stroke', '#000')
        .attr('stroke-width', 1.5)
        .text(text)
        .transition()
        .duration(700)
        .attr('transform', 'translate(0, -25) scale(1.3)')
        .style('opacity', 0)
        .remove();

    burstGroup.append('circle')
        .attr('r', 10)
        .attr('fill', 'none')
        .attr('stroke', color)
        .attr('stroke-width', 3)
        .transition()
        .duration(500)
        .attr('r', 40)
        .style('opacity', 0)
        .remove();
}
