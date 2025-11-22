'use client';

import { useState } from 'react';

export default function CoursVLAN() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handlePrint = () => {
    window.print();
  };

  const handleExport = () => {
    window.print();
  };

  return (
    <>
      <div className="controls">
        <button className="btn" onClick={handlePrint}>
          📄 Imprimer / PDF
        </button>
      </div>

      <div className="presentation">
        {/* Slide 1: Page de titre */}
        <div className="slide title-slide">
          <h1>Les VLANs</h1>
          <p className="subtitle">Virtual Local Area Network</p>
          <p className="subtitle" style={{ fontSize: '1.3rem', marginTop: '40px' }}>
            Cours Magistral - Réseaux Informatiques
          </p>
          <p style={{ marginTop: '60px', fontSize: '1.2rem' }}>Durée: 2 heures</p>
          <div className="slide-number">1</div>
        </div>

        {/* Slide 2: Plan du cours */}
        <div className="slide">
          <h2>Plan du Cours</h2>
          <ol style={{ fontSize: '1.3rem', lineHeight: '2.5' }}>
            <li>Introduction aux VLANs</li>
            <li>Principe de fonctionnement</li>
            <li>Types de VLANs</li>
            <li>Configuration des VLANs</li>
            <li>Trunk et Tagging (802.1Q)</li>
            <li>Routage Inter-VLAN</li>
            <li>Exemples pratiques</li>
            <li>Avantages et limitations</li>
          </ol>
          <div className="slide-number">2</div>
        </div>

        {/* Slide 3: Introduction */}
        <div className="slide">
          <h2>1. Introduction aux VLANs</h2>
          <h3>Qu'est-ce qu'un VLAN ?</h3>
          <p>
            Un <span className="highlight">VLAN (Virtual Local Area Network)</span> est un réseau local virtuel qui permet de segmenter logiquement un réseau physique en plusieurs réseaux indépendants.
          </p>
          <div className="info-box">
            <h4>💡 Définition</h4>
            <p>
              Les VLANs permettent de créer des domaines de broadcast distincts sur un même commutateur ou ensemble de commutateurs, sans nécessiter d'équipement physique supplémentaire.
            </p>
          </div>
          <h3>Pourquoi utiliser des VLANs ?</h3>
          <ul>
            <li>Améliorer la <strong>sécurité</strong> du réseau</li>
            <li>Réduire les <strong>domaines de broadcast</strong></li>
            <li>Faciliter la <strong>gestion</strong> du réseau</li>
            <li>Optimiser les <strong>performances</strong></li>
            <li>Permettre une organisation <strong>logique</strong> indépendante de la topologie physique</li>
          </ul>
          <div className="slide-number">3</div>
        </div>

        {/* Slide 4: Réseau sans VLAN */}
        <div className="slide">
          <h2>Réseau Traditionnel (Sans VLAN)</h2>
          <div className="network-diagram">
            <h3 style={{ textAlign: 'center', marginBottom: '30px' }}>Tous les appareils dans le même domaine de broadcast</h3>
            <div className="network-layout">
              <div className="device switch">
                <div>Switch</div>
                <div style={{ fontSize: '0.9rem' }}>24 Ports</div>
              </div>
              <div style={{ height: '40px', width: '2px', background: '#cbd5e0' }}></div>
              <div className="row">
                <div className="device">
                  <div>💻 PC Comptabilité</div>
                  <div className="label">192.168.1.10</div>
                </div>
                <div className="device">
                  <div>💻 PC RH</div>
                  <div className="label">192.168.1.20</div>
                </div>
                <div className="device">
                  <div>💻 PC IT</div>
                  <div className="label">192.168.1.30</div>
                </div>
                <div className="device">
                  <div>💻 PC Direction</div>
                  <div className="label">192.168.1.40</div>
                </div>
              </div>
            </div>
          </div>
          <div className="warning-box">
            <h4>⚠️ Problèmes</h4>
            <ul>
              <li>Tous les broadcasts sont reçus par tous les appareils</li>
              <li>Pas de séparation logique entre départements</li>
              <li>Risques de sécurité accrus</li>
              <li>Performances dégradées avec beaucoup d'appareils</li>
            </ul>
          </div>
          <div className="slide-number">4</div>
        </div>

        {/* Slide 5: Réseau avec VLANs */}
        <div className="slide">
          <h2>Réseau Segmenté avec VLANs</h2>
          <div className="network-diagram">
            <h3 style={{ textAlign: 'center', marginBottom: '30px' }}>Domaines de broadcast séparés</h3>
            <div className="network-layout">
              <div className="device switch">
                <div>Switch</div>
                <div style={{ fontSize: '0.9rem' }}>24 Ports</div>
                <div>
                  <span className="vlan-tag v10">VLAN 10</span>
                  <span className="vlan-tag v20">VLAN 20</span>
                  <span className="vlan-tag v30">VLAN 30</span>
                </div>
              </div>
              <div style={{ height: '40px', width: '2px', background: '#cbd5e0' }}></div>
              <div className="row">
                <div className="device vlan10">
                  <div>💻 PC Comptabilité</div>
                  <div className="label">192.168.10.10</div>
                  <span className="vlan-tag v10">VLAN 10</span>
                </div>
                <div className="device vlan20">
                  <div>💻 PC RH</div>
                  <div className="label">192.168.20.10</div>
                  <span className="vlan-tag v20">VLAN 20</span>
                </div>
                <div className="device vlan30">
                  <div>💻 PC IT</div>
                  <div className="label">192.168.30.10</div>
                  <span className="vlan-tag v30">VLAN 30</span>
                </div>
              </div>
            </div>
          </div>
          <div className="success-box">
            <h4>✅ Avantages</h4>
            <ul>
              <li>Séparation logique des départements</li>
              <li>Broadcasts limités à chaque VLAN</li>
              <li>Meilleure sécurité</li>
              <li>Performances optimisées</li>
            </ul>
          </div>
          <div className="slide-number">5</div>
        </div>

        {/* Slide 6: Principe de fonctionnement */}
        <div className="slide">
          <h2>2. Principe de Fonctionnement</h2>
          <h3>Fonctionnement des VLANs</h3>
          <p>
            Les VLANs fonctionnent au <span className="highlight">niveau 2 (liaison de données)</span> du modèle OSI. Chaque port d'un commutateur peut être assigné à un VLAN spécifique.
          </p>
          <div className="grid-2">
            <div>
              <h4>Domaine de Broadcast</h4>
              <ul>
                <li>Chaque VLAN = 1 domaine de broadcast</li>
                <li>Les trames broadcast restent dans le VLAN</li>
                <li>Isolation du trafic entre VLANs</li>
              </ul>
            </div>
            <div>
              <h4>Table CAM du Switch</h4>
              <ul>
                <li>Associe adresses MAC aux ports</li>
                <li>Intègre l'information du VLAN</li>
                <li>Format: MAC + VLAN ID + Port</li>
              </ul>
            </div>
          </div>
          <div className="table-container">
            <h4>Exemple de Table CAM</h4>
            <table>
              <thead>
                <tr>
                  <th>Adresse MAC</th>
                  <th>VLAN ID</th>
                  <th>Port</th>
                  <th>Type</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>00:1A:2B:3C:4D:5E</td>
                  <td>10</td>
                  <td>Fa0/1</td>
                  <td>Dynamic</td>
                </tr>
                <tr>
                  <td>00:1A:2B:3C:4D:5F</td>
                  <td>20</td>
                  <td>Fa0/5</td>
                  <td>Dynamic</td>
                </tr>
                <tr>
                  <td>00:1A:2B:3C:4D:60</td>
                  <td>10</td>
                  <td>Fa0/8</td>
                  <td>Dynamic</td>
                </tr>
                <tr>
                  <td>00:1A:2B:3C:4D:61</td>
                  <td>30</td>
                  <td>Fa0/12</td>
                  <td>Dynamic</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="slide-number">6</div>
        </div>

        {/* Slide 7: Types de VLANs */}
        <div className="slide">
          <h2>3. Types de VLANs</h2>
          <h3>VLAN par Port (Port-Based VLAN)</h3>
          <p>Le type le plus courant. Chaque port physique est assigné à un VLAN spécifique.</p>
          <div className="code-block">
            <div><span className="comment">! Configuration Switch Cisco</span></div>
            <div><span className="command">Switch(config)#</span> interface fastEthernet 0/1</div>
            <div><span className="command">Switch(config-if)#</span> switchport mode access</div>
            <div><span className="command">Switch(config-if)#</span> switchport access vlan 10</div>
          </div>

          <h3>VLAN par Adresse MAC</h3>
          <p>Association basée sur l'adresse MAC de l'appareil (moins courant).</p>

          <h3>VLAN par Protocole</h3>
          <p>Segmentation basée sur le protocole réseau (IPv4, IPv6, IPX, etc.).</p>

          <h3>VLANs Spéciaux</h3>
          <div className="grid-2">
            <div className="info-box">
              <h4>VLAN par Défaut (VLAN 1)</h4>
              <p>VLAN natif sur tous les switchs Cisco. Contient le trafic de gestion par défaut.</p>
            </div>
            <div className="info-box">
              <h4>VLAN Natif</h4>
              <p>VLAN utilisé pour les trames non taguées sur un lien trunk (par défaut VLAN 1).</p>
            </div>
          </div>
          <div className="slide-number">7</div>
        </div>

        {/* Slide 8: Configuration des VLANs */}
        <div className="slide">
          <h2>4. Configuration des VLANs</h2>
          <h3>Création d'un VLAN (Cisco IOS)</h3>
          <div className="code-block">
            <div><span className="comment">! Entrer en mode configuration</span></div>
            <div><span className="command">Switch{'>'}</span> enable</div>
            <div><span className="command">Switch#</span> configure terminal</div>
            <div></div>
            <div><span className="comment">! Créer le VLAN 10</span></div>
            <div><span className="command">Switch(config)#</span> vlan 10</div>
            <div><span className="command">Switch(config-vlan)#</span> name COMPTABILITE</div>
            <div><span className="command">Switch(config-vlan)#</span> exit</div>
            <div></div>
            <div><span className="comment">! Créer le VLAN 20</span></div>
            <div><span className="command">Switch(config)#</span> vlan 20</div>
            <div><span className="command">Switch(config-vlan)#</span> name RESSOURCES_HUMAINES</div>
            <div><span className="command">Switch(config-vlan)#</span> exit</div>
            <div></div>
            <div><span className="comment">! Créer le VLAN 30</span></div>
            <div><span className="command">Switch(config)#</span> vlan 30</div>
            <div><span className="command">Switch(config-vlan)#</span> name INFORMATIQUE</div>
            <div><span className="command">Switch(config-vlan)#</span> exit</div>
          </div>
          <div className="slide-number">8</div>
        </div>

        {/* Slide 9: Configuration ports access */}
        <div className="slide">
          <h2>Configuration des Ports en Mode Access</h2>
          <p>Un port en mode <span className="highlight">access</span> appartient à un seul VLAN et connecte un appareil final (PC, serveur, imprimante).</p>
          <div className="code-block">
            <div><span className="comment">! Configurer le port Fa0/1 pour VLAN 10</span></div>
            <div><span className="command">Switch(config)#</span> interface fastEthernet 0/1</div>
            <div><span className="command">Switch(config-if)#</span> switchport mode access</div>
            <div><span className="command">Switch(config-if)#</span> switchport access vlan 10</div>
            <div><span className="command">Switch(config-if)#</span> exit</div>
            <div></div>
            <div><span className="comment">! Configurer plusieurs ports simultanément</span></div>
            <div><span className="command">Switch(config)#</span> interface range fastEthernet 0/2-5</div>
            <div><span className="command">Switch(config-if-range)#</span> switchport mode access</div>
            <div><span className="command">Switch(config-if-range)#</span> switchport access vlan 20</div>
            <div><span className="command">Switch(config-if-range)#</span> exit</div>
            <div></div>
            <div><span className="comment">! Vérifier la configuration</span></div>
            <div><span className="command">Switch#</span> show vlan brief</div>
            <div><span className="command">Switch#</span> show interfaces fastEthernet 0/1 switchport</div>
          </div>
          <div className="slide-number">9</div>
        </div>

        {/* Slide 10: Trunk et 802.1Q */}
        <div className="slide">
          <h2>5. Trunk et Tagging 802.1Q</h2>
          <h3>Qu'est-ce qu'un Trunk ?</h3>
          <p>
            Un <span className="highlight">trunk</span> est un lien qui transporte le trafic de plusieurs VLANs entre deux switches ou entre un switch et un routeur.
          </p>
          <div className="network-diagram">
            <div className="network-layout">
              <div className="row" style={{ justifyContent: 'space-between', width: '100%' }}>
                <div>
                  <div className="device switch">
                    <div>Switch 1</div>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <div className="device vlan10" style={{ marginBottom: '10px' }}>PC VLAN 10</div>
                    <div className="device vlan20" style={{ marginBottom: '10px' }}>PC VLAN 20</div>
                    <div className="device vlan30">PC VLAN 30</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', flexDirection: 'column' }}>
                  <div className="connection trunk" style={{ width: '300px' }}></div>
                  <div className="label" style={{ fontWeight: 'bold', color: '#2d3748' }}>TRUNK (802.1Q)</div>
                  <div className="label">Transport de tous les VLANs</div>
                </div>
                <div>
                  <div className="device switch">
                    <div>Switch 2</div>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <div className="device vlan10" style={{ marginBottom: '10px' }}>PC VLAN 10</div>
                    <div className="device vlan20" style={{ marginBottom: '10px' }}>PC VLAN 20</div>
                    <div className="device vlan30">PC VLAN 30</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="info-box">
            <h4>📌 Point Important</h4>
            <p>Sans trunk, il faudrait un câble physique par VLAN entre les deux switches !</p>
          </div>
          <div className="slide-number">10</div>
        </div>

        {/* Slide 11: 802.1Q Tagging */}
        <div className="slide">
          <h2>Protocole 802.1Q (Dot1Q)</h2>
          <h3>Principe du Tagging</h3>
          <p>
            Le protocole <span className="highlight">IEEE 802.1Q</span> ajoute un tag de 4 octets dans la trame Ethernet pour identifier le VLAN d'appartenance.
          </p>
          <div className="network-diagram">
            <h4 style={{ textAlign: 'center' }}>Structure de la trame Ethernet avec 802.1Q</h4>
            <div style={{ display: 'flex', marginTop: '20px', fontSize: '0.9rem' }}>
              <div style={{ flex: 1, background: '#ebf8ff', border: '2px solid #3182ce', padding: '15px', textAlign: 'center' }}>
                <strong>Destination MAC</strong>
                <div className="label">6 octets</div>
              </div>
              <div style={{ flex: 1, background: '#ebf8ff', border: '2px solid #3182ce', padding: '15px', textAlign: 'center' }}>
                <strong>Source MAC</strong>
                <div className="label">6 octets</div>
              </div>
              <div style={{ flex: 1, background: '#fef3c7', border: '2px solid #f59e0b', padding: '15px', textAlign: 'center' }}>
                <strong>802.1Q Tag</strong>
                <div className="label">4 octets</div>
              </div>
              <div style={{ flex: 1, background: '#ebf8ff', border: '2px solid #3182ce', padding: '15px', textAlign: 'center' }}>
                <strong>Type/Length</strong>
                <div className="label">2 octets</div>
              </div>
              <div style={{ flex: 2, background: '#ebf8ff', border: '2px solid #3182ce', padding: '15px', textAlign: 'center' }}>
                <strong>Données</strong>
                <div className="label">46-1500 octets</div>
              </div>
              <div style={{ flex: 1, background: '#ebf8ff', border: '2px solid #3182ce', padding: '15px', textAlign: 'center' }}>
                <strong>FCS</strong>
                <div className="label">4 octets</div>
              </div>
            </div>
          </div>
          <h4>Composition du Tag 802.1Q (4 octets)</h4>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Champ</th>
                  <th>Taille</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>TPID</td>
                  <td>16 bits</td>
                  <td>Tag Protocol Identifier (0x8100)</td>
                </tr>
                <tr>
                  <td>PCP</td>
                  <td>3 bits</td>
                  <td>Priority Code Point (QoS)</td>
                </tr>
                <tr>
                  <td>DEI</td>
                  <td>1 bit</td>
                  <td>Drop Eligible Indicator</td>
                </tr>
                <tr>
                  <td>VID</td>
                  <td>12 bits</td>
                  <td>VLAN Identifier (0-4095)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="slide-number">11</div>
        </div>

        {/* Slide 12: Configuration Trunk */}
        <div className="slide">
          <h2>Configuration d'un Port Trunk</h2>
          <div className="code-block">
            <div><span className="comment">! Configurer le port Gi0/1 en mode trunk</span></div>
            <div><span className="command">Switch(config)#</span> interface gigabitEthernet 0/1</div>
            <div><span className="command">Switch(config-if)#</span> switchport mode trunk</div>
            <div></div>
            <div><span className="comment">! Spécifier le protocole d'encapsulation (sur certains switches)</span></div>
            <div><span className="command">Switch(config-if)#</span> switchport trunk encapsulation dot1q</div>
            <div></div>
            <div><span className="comment">! Définir le VLAN natif (optionnel, par défaut VLAN 1)</span></div>
            <div><span className="command">Switch(config-if)#</span> switchport trunk native vlan 99</div>
            <div></div>
            <div><span className="comment">! Autoriser certains VLANs spécifiques (sécurité)</span></div>
            <div><span className="command">Switch(config-if)#</span> switchport trunk allowed vlan 10,20,30</div>
            <div></div>
            <div><span className="comment">! Ou autoriser tous les VLANs</span></div>
            <div><span className="command">Switch(config-if)#</span> switchport trunk allowed vlan all</div>
            <div><span className="command">Switch(config-if)#</span> exit</div>
            <div></div>
            <div><span className="comment">! Vérification</span></div>
            <div><span className="command">Switch#</span> show interfaces trunk</div>
            <div><span className="command">Switch#</span> show interfaces gigabitEthernet 0/1 switchport</div>
          </div>
          <div className="slide-number">12</div>
        </div>

        {/* Slide 13: Routage Inter-VLAN */}
        <div className="slide">
          <h2>6. Routage Inter-VLAN</h2>
          <h3>Problématique</h3>
          <p>
            Par défaut, les VLANs sont <span className="highlight">isolés</span>. Un appareil du VLAN 10 ne peut pas communiquer avec un appareil du VLAN 20.
          </p>
          <div className="warning-box">
            <h4>⚠️ Limitation</h4>
            <p>Les VLANs fonctionnent au niveau 2 (liaison). Pour communiquer entre VLANs, il faut un équipement de niveau 3 (routeur ou switch L3).</p>
          </div>
          <h3>Solutions</h3>
          <div className="grid-2">
            <div className="info-box">
              <h4>1. Router-on-a-Stick</h4>
              <ul>
                <li>Un routeur avec une interface</li>
                <li>Sous-interfaces pour chaque VLAN</li>
                <li>Lien trunk entre switch et routeur</li>
                <li>Solution économique</li>
              </ul>
            </div>
            <div className="info-box">
              <h4>2. Switch Layer 3 (L3)</h4>
              <ul>
                <li>Switch avec capacités de routage</li>
                <li>Interfaces virtuelles SVI</li>
                <li>Performances supérieures</li>
                <li>Plus coûteux</li>
              </ul>
            </div>
          </div>
          <div className="slide-number">13</div>
        </div>

        {/* Slide 14: Router-on-a-Stick */}
        <div className="slide">
          <h2>Router-on-a-Stick - Schéma</h2>
          <div className="network-diagram">
            <div className="network-layout">
              <div className="device router">
                <div>🔀 Routeur</div>
                <div className="label">Gi0/0</div>
                <div style={{ fontSize: '0.85rem' }}>
                  <div>Gi0/0.10: 192.168.10.1</div>
                  <div>Gi0/0.20: 192.168.20.1</div>
                  <div>Gi0/0.30: 192.168.30.1</div>
                </div>
              </div>
              <div style={{ height: '40px' }}>
                <div className="connection trunk" style={{ width: '4px', height: '100%', margin: '0 auto' }}></div>
                <div className="label">TRUNK</div>
              </div>
              <div className="device switch">
                <div>Switch</div>
                <div>
                  <span className="vlan-tag v10">VLAN 10</span>
                  <span className="vlan-tag v20">VLAN 20</span>
                  <span className="vlan-tag v30">VLAN 30</span>
                </div>
              </div>
              <div style={{ height: '40px', width: '2px', background: '#cbd5e0', margin: '0 auto' }}></div>
              <div className="row">
                <div>
                  <div className="device vlan10">
                    <div>💻 PC1</div>
                    <div className="label">192.168.10.10</div>
                    <div className="label">GW: .10.1</div>
                  </div>
                  <span className="vlan-tag v10">VLAN 10</span>
                </div>
                <div>
                  <div className="device vlan20">
                    <div>💻 PC2</div>
                    <div className="label">192.168.20.10</div>
                    <div className="label">GW: .20.1</div>
                  </div>
                  <span className="vlan-tag v20">VLAN 20</span>
                </div>
                <div>
                  <div className="device vlan30">
                    <div>💻 PC3</div>
                    <div className="label">192.168.30.10</div>
                    <div className="label">GW: .30.1</div>
                  </div>
                  <span className="vlan-tag v30">VLAN 30</span>
                </div>
              </div>
            </div>
          </div>
          <div className="info-box">
            <h4>💡 Fonctionnement</h4>
            <p>Le routeur reçoit les trames taguées sur son interface physique, les route entre sous-interfaces selon les VLANs, et renvoie les paquets vers la bonne destination.</p>
          </div>
          <div className="slide-number">14</div>
        </div>

        {/* Slide 15: Configuration Router-on-a-Stick */}
        <div className="slide">
          <h2>Configuration Router-on-a-Stick</h2>
          <h3>Configuration du Switch</h3>
          <div className="code-block">
            <div><span className="comment">! Configurer le port vers le routeur en trunk</span></div>
            <div><span className="command">Switch(config)#</span> interface gigabitEthernet 0/1</div>
            <div><span className="command">Switch(config-if)#</span> switchport mode trunk</div>
            <div><span className="command">Switch(config-if)#</span> switchport trunk allowed vlan 10,20,30</div>
          </div>
          <h3>Configuration du Routeur</h3>
          <div className="code-block">
            <div><span className="comment">! Activer l'interface physique</span></div>
            <div><span className="command">Router(config)#</span> interface gigabitEthernet 0/0</div>
            <div><span className="command">Router(config-if)#</span> no shutdown</div>
            <div></div>
            <div><span className="comment">! Créer la sous-interface pour VLAN 10</span></div>
            <div><span className="command">Router(config)#</span> interface gigabitEthernet 0/0.10</div>
            <div><span className="command">Router(config-subif)#</span> encapsulation dot1Q 10</div>
            <div><span className="command">Router(config-subif)#</span> ip address 192.168.10.1 255.255.255.0</div>
            <div></div>
            <div><span className="comment">! Créer la sous-interface pour VLAN 20</span></div>
            <div><span className="command">Router(config)#</span> interface gigabitEthernet 0/0.20</div>
            <div><span className="command">Router(config-subif)#</span> encapsulation dot1Q 20</div>
            <div><span className="command">Router(config-subif)#</span> ip address 192.168.20.1 255.255.255.0</div>
            <div></div>
            <div><span className="comment">! Créer la sous-interface pour VLAN 30</span></div>
            <div><span className="command">Router(config)#</span> interface gigabitEthernet 0/0.30</div>
            <div><span className="command">Router(config-subif)#</span> encapsulation dot1Q 30</div>
            <div><span className="command">Router(config-subif)#</span> ip address 192.168.30.1 255.255.255.0</div>
          </div>
          <div className="slide-number">15</div>
        </div>

        {/* Slide 16: Switch L3 */}
        <div className="slide">
          <h2>Routage Inter-VLAN avec Switch L3</h2>
          <h3>Configuration avec SVI (Switched Virtual Interface)</h3>
          <div className="code-block">
            <div><span className="comment">! Activer le routage IP sur le switch</span></div>
            <div><span className="command">Switch(config)#</span> ip routing</div>
            <div></div>
            <div><span className="comment">! Créer l'interface virtuelle pour VLAN 10</span></div>
            <div><span className="command">Switch(config)#</span> interface vlan 10</div>
            <div><span className="command">Switch(config-if)#</span> ip address 192.168.10.1 255.255.255.0</div>
            <div><span className="command">Switch(config-if)#</span> no shutdown</div>
            <div></div>
            <div><span className="comment">! Créer l'interface virtuelle pour VLAN 20</span></div>
            <div><span className="command">Switch(config)#</span> interface vlan 20</div>
            <div><span className="command">Switch(config-if)#</span> ip address 192.168.20.1 255.255.255.0</div>
            <div><span className="command">Switch(config-if)#</span> no shutdown</div>
            <div></div>
            <div><span className="comment">! Créer l'interface virtuelle pour VLAN 30</span></div>
            <div><span className="command">Switch(config)#</span> interface vlan 30</div>
            <div><span className="command">Switch(config-if)#</span> ip address 192.168.30.1 255.255.255.0</div>
            <div><span className="command">Switch(config-if)#</span> no shutdown</div>
            <div></div>
            <div><span className="comment">! Vérification</span></div>
            <div><span className="command">Switch#</span> show ip route</div>
            <div><span className="command">Switch#</span> show ip interface brief</div>
          </div>
          <div className="success-box">
            <h4>✅ Avantages du Switch L3</h4>
            <ul>
              <li>Routage effectué au niveau matériel (ASIC)</li>
              <li>Performances très élevées (wire-speed)</li>
              <li>Pas besoin de routeur externe</li>
              <li>Simplifie la topologie</li>
            </ul>
          </div>
          <div className="slide-number">16</div>
        </div>

        {/* Slide 17: Exemple pratique complet */}
        <div className="slide">
          <h2>7. Exemple Pratique Complet</h2>
          <h3>Scénario: Entreprise avec 3 départements</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Département</th>
                  <th>VLAN ID</th>
                  <th>Réseau</th>
                  <th>Gateway</th>
                  <th>Ports Switch</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Comptabilité</td>
                  <td>10</td>
                  <td>192.168.10.0/24</td>
                  <td>192.168.10.1</td>
                  <td>Fa0/1-10</td>
                </tr>
                <tr>
                  <td>Ressources Humaines</td>
                  <td>20</td>
                  <td>192.168.20.0/24</td>
                  <td>192.168.20.1</td>
                  <td>Fa0/11-20</td>
                </tr>
                <tr>
                  <td>Informatique</td>
                  <td>30</td>
                  <td>192.168.30.0/24</td>
                  <td>192.168.30.1</td>
                  <td>Fa0/21-24</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h4>Objectifs</h4>
          <ul>
            <li>Séparer le trafic des trois départements</li>
            <li>Permettre la communication inter-départements via routeur</li>
            <li>Sécuriser les accès</li>
            <li>Optimiser les performances</li>
          </ul>
          <div className="slide-number">17</div>
        </div>

        {/* Slide 18: Configuration complète switch */}
        <div className="slide">
          <h2>Configuration Complète du Switch</h2>
          <div className="code-block">
            <div><span className="command">Switch{'>'}</span> enable</div>
            <div><span className="command">Switch#</span> configure terminal</div>
            <div></div>
            <div><span className="comment">! Créer les VLANs</span></div>
            <div><span className="command">Switch(config)#</span> vlan 10</div>
            <div><span className="command">Switch(config-vlan)#</span> name COMPTABILITE</div>
            <div><span className="command">Switch(config-vlan)#</span> exit</div>
            <div><span className="command">Switch(config)#</span> vlan 20</div>
            <div><span className="command">Switch(config-vlan)#</span> name RH</div>
            <div><span className="command">Switch(config-vlan)#</span> exit</div>
            <div><span className="command">Switch(config)#</span> vlan 30</div>
            <div><span className="command">Switch(config-vlan)#</span> name IT</div>
            <div><span className="command">Switch(config-vlan)#</span> exit</div>
            <div></div>
            <div><span className="comment">! Assigner les ports aux VLANs</span></div>
            <div><span className="command">Switch(config)#</span> interface range fa0/1-10</div>
            <div><span className="command">Switch(config-if-range)#</span> switchport mode access</div>
            <div><span className="command">Switch(config-if-range)#</span> switchport access vlan 10</div>
            <div><span className="command">Switch(config-if-range)#</span> exit</div>
            <div></div>
            <div><span className="command">Switch(config)#</span> interface range fa0/11-20</div>
            <div><span className="command">Switch(config-if-range)#</span> switchport mode access</div>
            <div><span className="command">Switch(config-if-range)#</span> switchport access vlan 20</div>
            <div><span className="command">Switch(config-if-range)#</span> exit</div>
            <div></div>
            <div><span className="command">Switch(config)#</span> interface range fa0/21-24</div>
            <div><span className="command">Switch(config-if-range)#</span> switchport mode access</div>
            <div><span className="command">Switch(config-if-range)#</span> switchport access vlan 30</div>
            <div><span className="command">Switch(config-if-range)#</span> exit</div>
            <div></div>
            <div><span className="comment">! Configurer le trunk vers le routeur</span></div>
            <div><span className="command">Switch(config)#</span> interface gi0/1</div>
            <div><span className="command">Switch(config-if)#</span> switchport mode trunk</div>
            <div><span className="command">Switch(config-if)#</span> switchport trunk allowed vlan 10,20,30</div>
            <div><span className="command">Switch(config-if)#</span> exit</div>
          </div>
          <div className="slide-number">18</div>
        </div>

        {/* Slide 19: Commandes de vérification */}
        <div className="slide">
          <h2>Commandes de Vérification</h2>
          <h3>Vérification des VLANs</h3>
          <div className="code-block">
            <div><span className="command">Switch#</span> show vlan brief</div>
            <div><span className="command">Switch#</span> show vlan id 10</div>
            <div><span className="command">Switch#</span> show vlan name COMPTABILITE</div>
          </div>
          <h3>Vérification des Interfaces</h3>
          <div className="code-block">
            <div><span className="command">Switch#</span> show interfaces status</div>
            <div><span className="command">Switch#</span> show interfaces fastEthernet 0/1 switchport</div>
            <div><span className="command">Switch#</span> show interfaces trunk</div>
          </div>
          <h3>Vérification de la Connectivité</h3>
          <div className="code-block">
            <div><span className="comment">! Depuis un PC</span></div>
            <div><span className="command">PC{'>'}</span> ping 192.168.10.1</div>
            <div><span className="command">PC{'>'}</span> ping 192.168.20.10</div>
            <div><span className="command">PC{'>'}</span> tracert 192.168.30.10</div>
          </div>
          <h3>Afficher la Table MAC</h3>
          <div className="code-block">
            <div><span className="command">Switch#</span> show mac address-table</div>
            <div><span className="command">Switch#</span> show mac address-table vlan 10</div>
            <div><span className="command">Switch#</span> show mac address-table interface fa0/1</div>
          </div>
          <div className="slide-number">19</div>
        </div>

        {/* Slide 20: Avantages des VLANs */}
        <div className="slide">
          <h2>8. Avantages et Limitations</h2>
          <div className="grid-2">
            <div className="pros comparison-item">
              <h4>✅ Avantages</h4>
              <ul>
                <li><strong>Sécurité:</strong> Isolation du trafic entre départements</li>
                <li><strong>Performance:</strong> Réduction des domaines de broadcast</li>
                <li><strong>Flexibilité:</strong> Organisation logique indépendante de la topologie</li>
                <li><strong>Gestion:</strong> Simplification de l'administration</li>
                <li><strong>Coût:</strong> Pas besoin de switchs physiques supplémentaires</li>
                <li><strong>QoS:</strong> Possibilité de prioriser le trafic par VLAN</li>
              </ul>
            </div>
            <div className="cons comparison-item">
              <h4>⚠️ Limitations</h4>
              <ul>
                <li><strong>Configuration:</strong> Complexité accrue de la configuration</li>
                <li><strong>Routage:</strong> Besoin d'équipement L3 pour communication inter-VLAN</li>
                <li><strong>Nombre:</strong> Limité à 4094 VLANs (802.1Q)</li>
                <li><strong>Broadcast:</strong> Les broadcasts restent dans chaque VLAN</li>
                <li><strong>Compétences:</strong> Nécessite une expertise réseau</li>
              </ul>
            </div>
          </div>
          <div className="slide-number">20</div>
        </div>

        {/* Slide 21: Bonnes pratiques */}
        <div className="slide">
          <h2>Bonnes Pratiques</h2>
          <h3>🔒 Sécurité</h3>
          <ul>
            <li>Ne pas utiliser le VLAN 1 par défaut pour les données utilisateur</li>
            <li>Changer le VLAN natif sur les trunks (différent de VLAN 1)</li>
            <li>Désactiver DTP (Dynamic Trunking Protocol) et forcer le mode trunk</li>
            <li>Limiter les VLANs autorisés sur chaque trunk</li>
            <li>Mettre les ports inutilisés dans un VLAN dédié et les shutdown</li>
          </ul>
          <h3>⚙️ Configuration</h3>
          <ul>
            <li>Utiliser des noms descriptifs pour les VLANs</li>
            <li>Documenter la configuration (plan d'adressage, attribution des ports)</li>
            <li>Utiliser VTP pruning pour optimiser le trafic trunk</li>
            <li>Créer un VLAN de management séparé</li>
            <li>Sauvegarder régulièrement les configurations</li>
          </ul>
          <h3>🎯 Design</h3>
          <ul>
            <li>Planifier la hiérarchie des VLANs selon l'organisation</li>
            <li>Limiter le nombre de VLANs pour simplifier la gestion</li>
            <li>Prévoir la scalabilité future</li>
          </ul>
          <div className="slide-number">21</div>
        </div>

        {/* Slide 22: Dépannage */}
        <div className="slide">
          <h2>Dépannage des VLANs</h2>
          <h3>Problèmes Courants</h3>
          <div className="warning-box">
            <h4>❌ Pas de connectivité dans le VLAN</h4>
            <ul>
              <li>Vérifier que le VLAN existe: <code>show vlan brief</code></li>
              <li>Vérifier l'assignation du port: <code>show interface switchport</code></li>
              <li>Vérifier que le port est actif: <code>show interface status</code></li>
            </ul>
          </div>
          <div className="warning-box">
            <h4>❌ Pas de communication inter-VLAN</h4>
            <ul>
              <li>Vérifier la configuration du routeur/switch L3</li>
              <li>Vérifier le trunk: <code>show interfaces trunk</code></li>
              <li>Vérifier les routes: <code>show ip route</code></li>
              <li>Vérifier la passerelle sur les PCs</li>
            </ul>
          </div>
          <div className="warning-box">
            <h4>❌ Trunk ne fonctionne pas</h4>
            <ul>
              <li>Vérifier le mode: <code>show interfaces trunk</code></li>
              <li>Vérifier l'encapsulation 802.1Q</li>
              <li>Vérifier les VLANs autorisés</li>
              <li>Vérifier le VLAN natif (doit être identique des deux côtés)</li>
            </ul>
          </div>
          <div className="slide-number">22</div>
        </div>

        {/* Slide 23: VTP */}
        <div className="slide">
          <h2>VTP - VLAN Trunking Protocol</h2>
          <h3>Qu'est-ce que VTP ?</h3>
          <p>
            <span className="highlight">VTP</span> est un protocole propriétaire Cisco qui permet de synchroniser automatiquement les configurations VLAN entre switches.
          </p>
          <h3>Modes VTP</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Mode</th>
                  <th>Créer VLAN</th>
                  <th>Envoyer Updates</th>
                  <th>Recevoir Updates</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Server</td>
                  <td>✅</td>
                  <td>✅</td>
                  <td>✅</td>
                </tr>
                <tr>
                  <td>Client</td>
                  <td>❌</td>
                  <td>✅</td>
                  <td>✅</td>
                </tr>
                <tr>
                  <td>Transparent</td>
                  <td>✅ (local)</td>
                  <td>✅ (forward)</td>
                  <td>❌</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="info-box">
            <h4>💡 Recommandation</h4>
            <p>Dans les environnements modernes, il est souvent recommandé d'utiliser le mode <strong>Transparent</strong> ou de désactiver VTP pour éviter les erreurs de configuration accidentelles.</p>
          </div>
          <div className="code-block">
            <div><span className="comment">! Configurer VTP</span></div>
            <div><span className="command">Switch(config)#</span> vtp mode transparent</div>
            <div><span className="command">Switch(config)#</span> vtp domain ENTREPRISE</div>
            <div><span className="command">Switch#</span> show vtp status</div>
          </div>
          <div className="slide-number">23</div>
        </div>

        {/* Slide 24: Cas d'usage avancés */}
        <div className="slide">
          <h2>Cas d'Usage Avancés</h2>
          <h3>VoIP et Téléphonie IP</h3>
          <p>Séparation du trafic voix et données sur le même port physique.</p>
          <div className="code-block">
            <div><span className="comment">! Configuration dual VLAN (data + voice)</span></div>
            <div><span className="command">Switch(config)#</span> interface fa0/1</div>
            <div><span className="command">Switch(config-if)#</span> switchport mode access</div>
            <div><span className="command">Switch(config-if)#</span> switchport access vlan 10</div>
            <div><span className="command">Switch(config-if)#</span> switchport voice vlan 100</div>
          </div>
          <h3>VLANs Privés (PVLAN)</h3>
          <p>Isolation des ports au sein d'un même VLAN (utile pour hébergement web, hôtels, etc.).</p>
          <h3>QoS avec VLANs</h3>
          <p>Priorisation du trafic selon le VLAN pour garantir la qualité de service.</p>
          <div className="code-block">
            <div><span className="comment">! Configurer la priorité CoS</span></div>
            <div><span className="command">Switch(config)#</span> mls qos</div>
            <div><span className="command">Switch(config)#</span> interface fa0/1</div>
            <div><span className="command">Switch(config-if)#</span> mls qos cos 5</div>
          </div>
          <div className="slide-number">24</div>
        </div>

        {/* Slide 25: Exercice pratique */}
        <div className="slide">
          <h2>Exercice Pratique</h2>
          <h3>📝 Scénario</h3>
          <p>
            Vous devez configurer un réseau pour une PME avec 2 switches et 1 routeur. L'entreprise a 4 départements et souhaite que seul le département IT puisse accéder au serveur.
          </p>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Département</th>
                  <th>VLAN</th>
                  <th>Réseau</th>
                  <th>Nombre de PCs</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Direction</td>
                  <td>10</td>
                  <td>192.168.10.0/24</td>
                  <td>5</td>
                </tr>
                <tr>
                  <td>Commercial</td>
                  <td>20</td>
                  <td>192.168.20.0/24</td>
                  <td>15</td>
                </tr>
                <tr>
                  <td>Production</td>
                  <td>30</td>
                  <td>192.168.30.0/24</td>
                  <td>20</td>
                </tr>
                <tr>
                  <td>IT</td>
                  <td>40</td>
                  <td>192.168.40.0/24</td>
                  <td>3</td>
                </tr>
                <tr>
                  <td>Serveurs</td>
                  <td>50</td>
                  <td>192.168.50.0/24</td>
                  <td>2</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>🎯 Tâches</h3>
          <ol>
            <li>Créer les 5 VLANs sur les deux switches</li>
            <li>Configurer le trunk entre les switches</li>
            <li>Assigner les ports aux bons VLANs</li>
            <li>Configurer le routage inter-VLAN</li>
            <li>Mettre en place des ACLs pour limiter l'accès au VLAN serveurs</li>
          </ol>
          <div className="slide-number">25</div>
        </div>

        {/* Slide 26: Récapitulatif */}
        <div className="slide">
          <h2>Récapitulatif</h2>
          <h3>Points Clés à Retenir</h3>
          <div className="success-box">
            <ul>
              <li>Les <strong>VLANs</strong> permettent de segmenter logiquement un réseau physique</li>
              <li>Chaque VLAN constitue un <strong>domaine de broadcast</strong> distinct</li>
              <li>Le standard <strong>802.1Q</strong> permet de transporter plusieurs VLANs sur un trunk</li>
              <li>Les ports access appartiennent à un seul VLAN, les ports trunk à plusieurs</li>
              <li>Le <strong>routage inter-VLAN</strong> nécessite un équipement de niveau 3</li>
              <li>Les VLANs améliorent la <strong>sécurité, performance et gestion</strong> du réseau</li>
            </ul>
          </div>
          <h3>Commandes Essentielles</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', fontSize: '0.95rem' }}>
            <div>
              <strong>Création:</strong>
              <div style={{ marginLeft: '10px' }}>
                <code>vlan 10</code><br/>
                <code>name DEPT</code>
              </div>
            </div>
            <div>
              <strong>Port Access:</strong>
              <div style={{ marginLeft: '10px' }}>
                <code>switchport mode access</code><br/>
                <code>switchport access vlan 10</code>
              </div>
            </div>
            <div>
              <strong>Port Trunk:</strong>
              <div style={{ marginLeft: '10px' }}>
                <code>switchport mode trunk</code><br/>
                <code>switchport trunk allowed vlan 10,20</code>
              </div>
            </div>
            <div>
              <strong>Vérification:</strong>
              <div style={{ marginLeft: '10px' }}>
                <code>show vlan brief</code><br/>
                <code>show interfaces trunk</code>
              </div>
            </div>
          </div>
          <div className="slide-number">26</div>
        </div>

        {/* Slide 27: Ressources */}
        <div className="slide">
          <h2>Ressources et Références</h2>
          <h3>📚 Documentation</h3>
          <ul>
            <li>RFC 802.1Q - IEEE Standard for Local and Metropolitan Area Networks</li>
            <li>Cisco CCNA Routing and Switching Study Guide</li>
            <li>Cisco IOS Configuration Guides</li>
          </ul>
          <h3>🛠️ Outils de Simulation</h3>
          <ul>
            <li><strong>Cisco Packet Tracer</strong> - Simulateur réseau gratuit</li>
            <li><strong>GNS3</strong> - Émulateur réseau avancé</li>
            <li><strong>EVE-NG</strong> - Plateforme d'émulation réseau</li>
          </ul>
          <h3>🌐 Sites Web Utiles</h3>
          <ul>
            <li>cisco.com/go/learningnetwork</li>
            <li>packetlife.net - Cheat sheets et références</li>
            <li>networklessons.com - Tutoriels détaillés</li>
          </ul>
          <h3>💬 Communautés</h3>
          <ul>
            <li>Reddit: r/networking, r/ccna</li>
            <li>Stack Overflow - Network Engineering</li>
            <li>Cisco Learning Network</li>
          </ul>
          <div className="slide-number">27</div>
        </div>

        {/* Slide 28: Questions */}
        <div className="slide title-slide">
          <h1>Questions ?</h1>
          <p className="subtitle" style={{ marginTop: '60px' }}>Merci de votre attention</p>
          <div style={{ marginTop: '80px', fontSize: '1.2rem' }}>
            <p>📧 Contact: cours.reseau@exemple.fr</p>
            <p style={{ marginTop: '20px' }}>📖 Supports disponibles en ligne</p>
          </div>
          <div className="slide-number">28</div>
        </div>
      </div>
    </>
  );
}
